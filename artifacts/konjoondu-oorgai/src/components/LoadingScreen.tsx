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
const JAR_TOP = 4;     // interior top y (neck bottom)
const JAR_BOTTOM = 260; // interior bottom y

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

/* ── Ingredient pieces that drop into the jar ── */
function Ingredient({ shape, x, y, rotate, delay }: {
  shape: 'mango' | 'chili' | 'garlic' | 'leaf'; x: number; y: number; rotate: number; delay: number;
}) {
  const common = {
    initial: { y: y - 140, opacity: 0, rotate: rotate - 120, scale: 0.5 },
    animate: { y, opacity: 0.92, rotate, scale: 1 },
    transition: { delay, duration: 0.7, ease: [0.25, 0.5, 0.3, 1.3] as any },
  };
  if (shape === 'mango') {
    return (
      <motion.ellipse cx={x} cy={0} rx={11} ry={7} fill="#e8a23c" stroke="#c47f22" strokeWidth={0.8} {...common} style={{ transformOrigin: `${x}px 0px` }} />
    );
  }
  if (shape === 'chili') {
    return (
      <motion.path
        d={`M${x - 10},-4 Q${x},-12 ${x + 10},-2 Q${x + 4},6 ${x - 6},8 Q${x - 12},4 ${x - 10},-4 Z`}
        fill="#c0392b" stroke="#7a1f16" strokeWidth={0.7} {...common} style={{ transformOrigin: `${x}px 0px` }}
      />
    );
  }
  if (shape === 'garlic') {
    return (
      <motion.ellipse cx={x} cy={0} rx={8} ry={9} fill="#f2ecd8" stroke="#cfc4a0" strokeWidth={0.8} {...common} style={{ transformOrigin: `${x}px 0px` }} />
    );
  }
  return (
    <motion.path
      d={`M${x},-9 C${x + 8},-6 ${x + 8},6 ${x},9 C${x - 8},6 ${x - 8},-6 ${x},-9 Z`}
      fill="#3f8f4f" stroke="#245c30" strokeWidth={0.7} {...common} style={{ transformOrigin: `${x}px 0px` }}
    />
  );
}

/* ── Splash droplet on lid pop ── */
function Droplet({ angle, dist, size, delay }: { angle: number; dist: number; size: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size, height: size, background: 'radial-gradient(circle, #b7e08a 0%, #6fae4a 100%)',
        left: '50%', top: '38%', marginLeft: -size / 2, marginTop: -size / 2,
        boxShadow: '0 0 8px rgba(150,220,120,0.6)',
      }}
      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 40, opacity: 0, scale: 0.3 }}
      transition={{ delay, duration: 0.85, ease: [0.2, 0.7, 0.3, 1] }}
    />
  );
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'in' | 'load' | 'burst' | 'exit'>('in');

  const bubbles = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: 10 }, (_, i) => ({
      id: i, x: 55 + r() * 90, size: r() * 2.2 + 1.2, delay: r() * 2.5, dur: r() * 1.5 + 1.8,
    }));
  }, []);

  const droplets = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i, angle: (i / 20) * Math.PI * 2 - Math.PI / 2, dist: 60 + (i * 13) % 90, size: 4 + (i * 3) % 8, delay: (i % 5) * 0.02,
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
            setTimeout(onComplete, 900);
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

      {/* ── EXIT: iris wipe from jar center ── */}
      <AnimatePresence>
        {isExit && (
          <motion.div
            key="iris"
            className="absolute rounded-full z-50"
            style={{
              left: '50%', top: '46%', background: 'hsl(142,55%,42%)',
              width: 40, height: 40, marginLeft: -20, marginTop: -20,
            }}
            initial={{ scale: 0.5, opacity: 1 }}
            animate={{ scale: 90, opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.7, 0, 0.2, 1] }}
          />
        )}
      </AnimatePresence>

      {/* ── Background gradient + vignette ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 70% at 50% 42%, #142e1f 0%, #0c1e14 45%, #060f0a 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)' }}
      />

      {/* ── Giant morphing background number ── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isExit ? 0 : 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <span
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(220px, 42vw, 480px)',
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(134,212,120,0.16)',
            fontVariantNumeric: 'tabular-nums',
            lineHeight: 1,
            transform: 'translateY(-2%)',
          }}
        >
          {progress}
        </span>
      </motion.div>

      {/* ── JAR ── */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ marginTop: '-4%' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1.1, 0.3, 1] }}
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
                <stop offset="50%" stopColor="rgba(255,255,255,0.16)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
              </linearGradient>
            </defs>

            {/* Lid */}
            <motion.g
              initial={{ y: 0, opacity: 0 }}
              animate={isBurst || isExit
                ? { y: -160, opacity: 0, rotate: -35 }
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
              {/* fill body */}
              <motion.rect
                x={30} width={140} height={340}
                fill="url(#liquidGrad)"
                animate={{ y: isLoad ? fillTranslateY : JAR_BOTTOM }}
                transition={{ duration: 0.15, ease: 'linear' }}
              />
              {/* surface ripple line */}
              <motion.g animate={{ y: isLoad ? fillTranslateY : JAR_BOTTOM }} transition={{ duration: 0.15, ease: 'linear' }}>
                <motion.path
                  d="M20,0 Q45,-5 70,0 T120,0 T170,0 T220,0"
                  fill="none" stroke="rgba(220,255,200,0.65)" strokeWidth={1.6}
                  animate={{ x: [0, -50] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                />
              </motion.g>

              {/* ingredients */}
              {ingredientDrops.map((ing, i) => progress >= ing.threshold && (
                <Ingredient key={i} shape={ing.shape} x={ing.x} y={ing.y} rotate={ing.rotate} delay={0} />
              ))}

              {/* bubbles — only once liquid has started */}
              {progress > 4 && bubbles.map(b => <Bubble key={b.id} {...b} />)}
            </g>

            {/* glass highlight sheen */}
            <rect x={54} y={40} width={14} height={200} rx={7} fill="url(#glassGrad)" opacity={0.5} />

            {/* jar re-outline on top for crisp edge over liquid */}
            <path d={JAR_PATH} fill="none" stroke="rgba(200,235,200,0.35)" strokeWidth={1.5} />
          </svg>
        </motion.div>
      </div>

      {/* ── Splash droplets on lid pop ── */}
      <AnimatePresence>
        {isBurst && droplets.map(d => <Droplet key={d.id} {...d} />)}
      </AnimatePresence>

      {/* ── Bottom kinetic wordmark ── */}
      <div className="absolute inset-x-0 z-10 flex flex-col items-center pointer-events-none select-none" style={{ bottom: '9%' }}>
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

        {/* status line */}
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
      </div>
    </div>
  );
}
