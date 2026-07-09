import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const TOTAL_MS = 3200;

function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

/* ── Jar geometry (viewBox 0 0 200 280) ── */
const JAR_PATH =
  'M76,6 H124 V30 C124,30 156,38 156,74 V228 C156,247 140,262 121,262 H79 ' +
  'C60,262 44,247 44,228 V74 C44,38 76,30 76,30 Z';
const JAR_TOP = 4;
const JAR_BOTTOM = 260;

/* ── Rising bubble inside jar ── */
function Bubble({ x, size, delay, dur }: { x: number; size: number; delay: number; dur: number }) {
  return (
    <motion.circle
      cx={x} r={size}
      fill="rgba(230,255,220,0.55)"
      initial={{ cy: JAR_BOTTOM - 4, opacity: 0 }}
      animate={{ cy: JAR_TOP + 10, opacity: [0, 0.8, 0.8, 0] }}
      transition={{ delay, duration: dur, repeat: Infinity, repeatDelay: 0.3, ease: 'easeIn' }}
    />
  );
}

/* ── Ingredient pieces that drop into the jar, then bob gently ── */
function Ingredient({ shape, x, y, rotate, delay }: {
  shape: 'mango' | 'chili' | 'garlic' | 'leaf'; x: number; y: number; rotate: number; delay: number;
}) {
  return (
    <motion.g
      initial={{ y: y - 150, opacity: 0, rotate: rotate - 130, scale: 0.4 }}
      animate={{ y: [y - 150, y + 6, y - 3, y], opacity: [0, 0.95, 0.95, 0.95], rotate: [rotate - 130, rotate + 6, rotate - 2, rotate], scale: [0.4, 1.08, 0.97, 1] }}
      transition={{ delay, duration: 0.85, times: [0, 0.6, 0.85, 1], ease: 'easeOut' }}
    >
      <motion.g
        animate={{ y: [0, -4, 0], rotate: [rotate - 3, rotate + 3, rotate - 3] }}
        transition={{ duration: 2.6 + (x % 5) * 0.3, repeat: Infinity, ease: 'easeInOut', delay: delay + 1 }}
        style={{ transformOrigin: `${x}px ${y}px` }}
      >
        {shape === 'mango' && (
          <ellipse cx={x} cy={0} rx={11} ry={7} fill="#e8a23c" stroke="#c47f22" strokeWidth={0.8} />
        )}
        {shape === 'chili' && (
          <path d={`M${x - 10},-4 Q${x},-12 ${x + 10},-2 Q${x + 4},6 ${x - 6},8 Q${x - 12},4 ${x - 10},-4 Z`} fill="#c0392b" stroke="#7a1f16" strokeWidth={0.7} />
        )}
        {shape === 'garlic' && (
          <ellipse cx={x} cy={0} rx={8} ry={9} fill="#f2ecd8" stroke="#cfc4a0" strokeWidth={0.8} />
        )}
        {shape === 'leaf' && (
          <path d={`M${x},-9 C${x + 8},-6 ${x + 8},6 ${x},9 C${x - 8},6 ${x - 8},-6 ${x},-9 Z`} fill="#3f8f4f" stroke="#245c30" strokeWidth={0.7} />
        )}
      </motion.g>
    </motion.g>
  );
}

/* ── Splash droplet on lid pop ── */
function Droplet({ angle, dist, size, delay }: { angle: number; dist: number; size: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size, height: size, background: 'radial-gradient(circle, #c8ecac 0%, #6fae4a 100%)',
        left: '50%', top: '35%', marginLeft: -size / 2, marginTop: -size / 2,
        boxShadow: '0 0 10px rgba(150,220,120,0.7)',
      }}
      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 30, opacity: 0, scale: 0.3 }}
      transition={{ delay, duration: 0.9, ease: [0.2, 0.7, 0.3, 1] }}
    />
  );
}

/* ── Drifting aroma wisp ── */
function Wisp({ x, delay }: { x: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`, top: '30%', width: 10, height: 24,
        background: 'radial-gradient(ellipse, rgba(220,245,210,0.35) 0%, transparent 75%)',
        filter: 'blur(3px)',
      }}
      animate={{ y: [0, -60, -110], x: [0, 12, -8], opacity: [0, 0.6, 0], scale: [0.6, 1.2, 1.6] }}
      transition={{ delay, duration: 3.2, repeat: Infinity, repeatDelay: 1.2, ease: 'easeOut' }}
    />
  );
}

/* ── Condensation droplet sliding down the glass ── */
function Condensation({ x, delay, dur }: { x: number; delay: number; dur: number }) {
  return (
    <motion.circle
      cx={x} r={1.6}
      fill="rgba(210,240,220,0.5)"
      initial={{ cy: 60, opacity: 0 }}
      animate={{ cy: [60, 90, 150, 220], opacity: [0, 0.7, 0.6, 0] }}
      transition={{ delay, duration: dur, repeat: Infinity, repeatDelay: 1.5, ease: 'easeIn' }}
    />
  );
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'in' | 'load' | 'burst' | 'exit'>('in');

  const bubbles = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: 12 }, (_, i) => ({
      id: i, x: 55 + r() * 90, size: r() * 2.2 + 1.2, delay: r() * 2.5, dur: r() * 1.5 + 1.8,
    }));
  }, []);

  const droplets = useMemo(() =>
    Array.from({ length: 24 }, (_, i) => ({
      id: i, angle: (i / 24) * Math.PI * 2 - Math.PI / 2, dist: 65 + (i * 13) % 100, size: 4 + (i * 3) % 9, delay: (i % 5) * 0.02,
    })), []);

  const wisps = useMemo(() => [
    { id: 0, x: 44, delay: 0.4 }, { id: 1, x: 52, delay: 1.6 }, { id: 2, x: 48, delay: 2.9 },
  ], []);

  const condensation = useMemo(() => {
    const r = rng(23);
    return Array.from({ length: 6 }, (_, i) => ({
      id: i, x: 55 + r() * 90, delay: r() * 3, dur: r() * 2 + 3,
    }));
  }, []);

  /* liquid flood wave particles for exit */
  const floodBubbles = useMemo(() =>
    Array.from({ length: 16 }, (_, i) => ({
      id: i, x: (i * 6.3) % 100, delay: 0.1 + (i % 6) * 0.05, size: 4 + (i * 5) % 14,
    })), []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('load'), 450);
    const t2 = setTimeout(() => {
      const start = Date.now();
      const id = setInterval(() => {
        const elapsed = Date.now() - start;
        const t = Math.min(1, elapsed / TOTAL_MS);
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        const val = eased * 100;
        setProgress(Math.round(val));
        if (val >= 99.5) {
          clearInterval(id);
          setProgress(100);
          setPhase('burst');
          setTimeout(() => {
            setPhase('exit');
            setTimeout(onComplete, 1200);
          }, 700);
        }
      }, 16);
      return () => clearInterval(id);
    }, 450);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete]);

  const isExit = phase === 'exit';
  const isBurst = phase === 'burst';
  const isLoad = phase === 'load' || isBurst || isExit;

  const fillTranslateY = JAR_BOTTOM - (progress / 100) * (JAR_BOTTOM - JAR_TOP) - 2;

  const ingredientDrops: { shape: 'mango' | 'chili' | 'garlic' | 'leaf'; x: number; y: number; rotate: number; threshold: number }[] = [
    { shape: 'mango', x: 78, y: 205, rotate: -12, threshold: 22 },
    { shape: 'chili', x: 122, y: 175, rotate: 20, threshold: 42 },
    { shape: 'garlic', x: 68, y: 145, rotate: 8, threshold: 62 },
    { shape: 'leaf', x: 128, y: 115, rotate: -18, threshold: 80 },
  ];

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden" style={{ background: '#0a1410' }}>

      {/* ── Background gradient + vignette ── */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: isExit ? 0 : 1 }}
        transition={{ duration: 0.5, delay: isExit ? 0.3 : 0 }}
        style={{
          background: 'radial-gradient(ellipse 80% 70% at 50% 42%, #142e1f 0%, #0c1e14 45%, #060f0a 100%)',
        }}
      />
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: isExit ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)' }}
      />

      {/* ── Soft drifting light rays ── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{ opacity: isExit ? 0 : 0.4 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          style={{
            width: 900, height: 900, borderRadius: '50%',
            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(120,200,100,0.06) 20deg, transparent 50deg, transparent 160deg, rgba(120,200,100,0.05) 190deg, transparent 220deg, transparent 320deg, rgba(120,200,100,0.06) 340deg, transparent 360deg)',
          }}
        />
      </motion.div>

      {/* ── AROMA WISPS ── */}
      <AnimatePresence>
        {!isExit && wisps.map(w => <Wisp key={w.id} {...w} />)}
      </AnimatePresence>

      {/* ── JAR (gentle idle sway, tilts + pours on exit) ── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ marginTop: '-4%' }}
        animate={{
          opacity: isExit ? 0 : 1,
          y: isExit ? 60 : 0,
          scale: isExit ? 0.85 : 1,
        }}
        transition={isExit
          ? { duration: 0.6, ease: 'easeIn', delay: 0.35 }
          : { duration: 0.45, ease: 'easeIn' }
        }
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 40, rotate: 0 }}
          animate={isExit
            ? { opacity: 1, scale: 1, y: 0, rotate: 58 }
            : { opacity: 1, scale: 1, y: 0, rotate: [0, 1.2, 0, -1.2, 0] }
          }
          transition={isExit
            ? { rotate: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } }
            : {
                opacity: { duration: 0.8, ease: [0.22, 1.1, 0.3, 1] },
                scale: { duration: 0.8, ease: [0.22, 1.1, 0.3, 1] },
                y: { duration: 0.8, ease: [0.22, 1.1, 0.3, 1] },
                rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 },
              }
          }
          style={{ transformOrigin: '100px 260px' }}
        >
          <svg width="200" height="290" viewBox="-10 -30 220 320" overflow="visible">
            <defs>
              <clipPath id="jarClip"><path d={JAR_PATH} /></clipPath>
              <linearGradient id="liquidGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a8d96a" />
                <stop offset="45%" stopColor="#6fae4a" />
                <stop offset="100%" stopColor="#3f7a35" />
              </linearGradient>
              <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.18)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
              </linearGradient>
              <radialGradient id="sparkleGrad" cx="50%" cy="50%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </radialGradient>
            </defs>

            {/* Lid */}
            <motion.g
              initial={{ y: 0, opacity: 0 }}
              animate={isBurst || isExit
                ? { y: -170, opacity: 0, rotate: -40 }
                : { y: 0, opacity: 1, rotate: 0 }
              }
              transition={isBurst || isExit
                ? { duration: 0.7, ease: [0.3, 0, 0.4, 1] }
                : { delay: 0.3, duration: 0.5 }
              }
              style={{ transformOrigin: '100px 4px' }}
            >
              <rect x={64} y={-22} width={72} height={24} rx={5} fill="#3a5c3f" stroke="#264029" strokeWidth={1.2} />
              <rect x={64} y={-22} width={72} height={7} rx={3} fill="#4d7852" />
              <rect x={72} y={-16} width={20} height={2.5} rx={1.2} fill="rgba(255,255,255,0.3)" />
            </motion.g>

            {/* Jar glass outline — self-drawing */}
            <motion.path
              d={JAR_PATH}
              fill="rgba(255,255,255,0.02)"
              stroke="rgba(200,235,200,0.55)"
              strokeWidth={2}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
            />

            {/* Liquid + contents, clipped to jar */}
            <g clipPath="url(#jarClip)">
              <motion.rect
                x={30} width={140} height={340}
                fill="url(#liquidGrad)"
                animate={{ y: isLoad ? fillTranslateY : JAR_BOTTOM }}
                transition={{ duration: 0.15, ease: 'linear' }}
              />
              <motion.g animate={{ y: isLoad ? fillTranslateY : JAR_BOTTOM }} transition={{ duration: 0.15, ease: 'linear' }}>
                <motion.path
                  d="M20,0 Q45,-5 70,0 T120,0 T170,0 T220,0"
                  fill="none" stroke="rgba(220,255,200,0.65)" strokeWidth={1.6}
                  animate={{ x: [0, -50] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                />
                {/* light shimmer glints on liquid surface */}
                <motion.circle
                  cx={30} cy={2} r={3} fill="url(#sparkleGrad)"
                  animate={{ cx: [30, 170, 30], opacity: [0, 0.8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.g>

              {ingredientDrops.map((ing, i) => progress >= ing.threshold && (
                <Ingredient key={i} shape={ing.shape} x={ing.x} y={ing.y} rotate={ing.rotate} delay={0} />
              ))}

              {progress > 4 && bubbles.map(b => <Bubble key={b.id} {...b} />)}
            </g>

            {/* condensation on glass exterior */}
            {condensation.map(c => <Condensation key={c.id} {...c} />)}

            {/* glass highlight sheen */}
            <rect x={54} y={40} width={14} height={200} rx={7} fill="url(#glassGrad)" opacity={0.5} />

            {/* label */}
            <motion.g
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5, ease: 'backOut' }}
              style={{ transformOrigin: '100px 150px' }}
            >
              <rect x={58} y={128} width={84} height={44} rx={4} fill="rgba(255,250,235,0.94)" stroke="rgba(120,90,40,0.25)" strokeWidth={1} />
              <text x={100} y={148} textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize={11} fontWeight={800} fill="#3a5c3f" letterSpacing="0.5">ESAN</text>
              <text x={100} y={161} textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize={6} fontWeight={600} fill="#7a8f6a" letterSpacing="1.5">FOODS</text>
            </motion.g>

            {/* jar re-outline on top for crisp edge */}
            <path d={JAR_PATH} fill="none" stroke="rgba(200,235,200,0.35)" strokeWidth={1.5} />
          </svg>
        </motion.div>
      </motion.div>

      {/* ── Splash droplets on lid pop ── */}
      <AnimatePresence>
        {isBurst && droplets.map(d => <Droplet key={d.id} {...d} />)}
      </AnimatePresence>

      {/* ── Bottom kinetic wordmark ── */}
      <motion.div
        className="absolute inset-x-0 z-10 flex flex-col items-center pointer-events-none select-none"
        style={{ bottom: '9%' }}
        animate={{ opacity: isExit ? 0 : 1, y: isExit ? 20 : 0 }}
        transition={{ duration: 0.35 }}
      >
        <div style={{ overflow: 'hidden', paddingBottom: 4 }}>
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.35, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(30px, 5vw, 46px)',
              letterSpacing: '0.05em',
              color: 'transparent',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              backgroundImage: 'linear-gradient(150deg, #d7f5c4 0%, #9ad66c 45%, #5a9c48 100%)',
              filter: 'drop-shadow(0 4px 16px rgba(120,200,90,0.35))',
            }}
          >
            ESAN FOODS
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          style={{ width: 120, height: 1, background: 'linear-gradient(90deg, transparent, rgba(154,214,108,0.6), transparent)', marginTop: 8 }}
        />

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 0.55, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          style={{
            marginTop: 8,
            fontFamily: 'Poppins, sans-serif',
            fontSize: 'clamp(9px, 1.2vw, 11px)',
            fontWeight: 600,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'hsl(93,40%,72%)',
          }}
        >
          Small-batch · Thoothukudi
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.42 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          style={{
            marginTop: 16,
            fontFamily: 'Poppins, sans-serif',
            fontSize: 'clamp(10px, 1.2vw, 12px)',
            fontWeight: 500,
            letterSpacing: '0.05em',
            color: 'rgba(210,240,200,0.7)',
          }}
        >
          {progress < 22 ? 'Sourcing fresh mango…' :
           progress < 42 ? 'Adding red chili…' :
           progress < 62 ? 'Crushing garlic…' :
           progress < 80 ? 'Curry leaf infusion…' :
           progress < 100 ? 'Sealing the jar…' : '✦ Fresh and ready'}
        </motion.p>
      </motion.div>

      {/* ══════════════════════════════════════════
          EXIT — liquid flood wipe pouring up screen
          ══════════════════════════════════════════ */}
      <AnimatePresence>
        {isExit && (
          <motion.div key="flood" className="absolute inset-0 z-50 overflow-hidden">
            <motion.div
              className="absolute inset-x-0 bottom-0"
              initial={{ height: '0%' }}
              animate={{ height: '115%' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.2, 1], delay: 0.4 }}
              style={{ background: 'linear-gradient(180deg, #7fc158 0%, #4f9a3e 55%, #2f6b2e 100%)' }}
            >
              {/* wavy leading edge */}
              <motion.svg
                className="absolute left-0 right-0"
                style={{ top: -22, width: '100%', height: 28 }}
                viewBox="0 0 400 28"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M0,14 Q50,0 100,14 T200,14 T300,14 T400,14 T500,14 V28 H0 Z"
                  fill="#7fc158"
                  animate={{ x: [0, -100] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                />
              </motion.svg>
              {/* rising bubbles inside the flood */}
              {floodBubbles.map(b => (
                <motion.div
                  key={b.id}
                  className="absolute rounded-full"
                  style={{ left: `${b.x}%`, bottom: 0, width: b.size, height: b.size, background: 'rgba(255,255,255,0.35)' }}
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: -260, opacity: [0, 0.7, 0] }}
                  transition={{ delay: b.delay, duration: 1.1, ease: 'easeOut' }}
                />
              ))}
            </motion.div>
            {/* soft light flash right as flood covers screen */}
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ delay: 0.75, duration: 0.5 }}
              style={{ background: 'radial-gradient(circle at 50% 60%, rgba(255,255,255,0.7) 0%, transparent 60%)' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
