import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const TOTAL_MS = 3400;

/* ── tiny seeded rng for stable particles ── */
function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

/* ──────────────────────────────────────────
   Self-drawing ring — SVG stroke-dashoffset
   ────────────────────────────────────────── */
function Ring({
  r, delay, dur, stroke = 'rgba(134,212,120,0.3)',
  sw = 1, dashes = '', dots = 0, rotateDur = 0,
}: {
  r: number; delay: number; dur: number;
  stroke?: string; sw?: number; dashes?: string;
  dots?: number; rotateDur?: number;
}) {
  const circ = 2 * Math.PI * r;
  return (
    <motion.g
      animate={rotateDur ? { rotate: 360 } : undefined}
      transition={rotateDur ? { duration: rotateDur, repeat: Infinity, ease: 'linear' } : undefined}
    >
      <motion.circle
        cx={0} cy={0} r={r}
        fill="none" stroke={stroke} strokeWidth={sw}
        strokeDasharray={dashes || String(circ)}
        initial={{ strokeDashoffset: circ, opacity: 0 }}
        animate={{ strokeDashoffset: 0, opacity: 1 }}
        transition={{ delay, duration: dur, ease: [0.4, 0, 0.2, 1] }}
      />
      {dots > 0 && Array.from({ length: dots }).map((_, i) => {
        const a = (i / dots) * Math.PI * 2;
        return (
          <motion.circle
            key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={2.5}
            fill={stroke}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + dur * 0.75 + i * 0.05, duration: 0.35, ease: 'backOut' }}
          />
        );
      })}
    </motion.g>
  );
}

/* ── Kolam arm: curved line + loop at tip ── */
function Arm({ angleDeg, delay }: { angleDeg: number; delay: number }) {
  const L = 92;
  const rad = (angleDeg * Math.PI) / 180;
  const ex = Math.cos(rad) * L;
  const ey = Math.sin(rad) * L;
  const cx = Math.cos((angleDeg - 28) * Math.PI / 180) * L * 0.5;
  const cy = Math.sin((angleDeg - 28) * Math.PI / 180) * L * 0.5;
  return (
    <motion.g>
      <motion.path
        d={`M0 0 Q${cx} ${cy} ${ex} ${ey}`}
        fill="none" stroke="rgba(134,212,120,0.45)" strokeWidth={1.1} strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay, duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
      />
      <motion.circle
        cx={ex} cy={ey} r={7} fill="none"
        stroke="rgba(134,212,120,0.4)" strokeWidth={0.9}
        style={{ transformOrigin: `${ex}px ${ey}px` }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.7, duration: 0.45, ease: 'backOut' }}
      />
      <motion.circle
        cx={ex} cy={ey} r={2.5} fill="rgba(134,212,120,0.75)"
        style={{ transformOrigin: `${ex}px ${ey}px` }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.82, duration: 0.35, ease: 'backOut' }}
      />
    </motion.g>
  );
}

/* ── Central leaf SVG that draws itself ── */
function Leaf({ delay }: { delay: number }) {
  return (
    <svg width="100" height="100" viewBox="-50 -50 100 100" overflow="visible">
      <defs>
        <radialGradient id="lg" cx="50%" cy="30%">
          <stop offset="0%" stopColor="rgba(134,212,120,0.3)" />
          <stop offset="100%" stopColor="rgba(60,160,60,0.05)" />
        </radialGradient>
      </defs>
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay, duration: 0.3 }}
      >
        {/* Outer leaf shape */}
        <motion.path
          d="M0,-40 C20,-28 30,-6 26,16 C20,36 2,46 0,46 C-2,46 -20,36 -26,16 C-30,-6 -20,-28 0,-40Z"
          fill="url(#lg)"
          stroke="rgba(134,212,120,0.65)"
          strokeWidth={1.2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay, duration: 1.3, ease: [0.4, 0, 0.2, 1] }}
        />
        {/* Center vein */}
        <motion.path
          d="M0,-36 Q1,4 0,44"
          fill="none" stroke="rgba(134,212,120,0.45)" strokeWidth={0.8} strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: delay + 0.55, duration: 0.9 }}
        />
        {/* Side veins */}
        {[-20, -6, 8, 22].map((y, i) => (
          <motion.path
            key={i}
            d={`M0,${y} Q${i < 2 ? -15 : 15},${y - 3} ${i < 2 ? -24 : 24},${y + 3}`}
            fill="none" stroke="rgba(134,212,120,0.28)" strokeWidth={0.6} strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: delay + 0.85 + i * 0.09, duration: 0.5 }}
          />
        ))}
        {/* Center glow dot */}
        <motion.circle
          cx={0} cy={3} r={5}
          fill="rgba(134,212,120,0.55)"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.5, 1] }}
          transition={{ delay: delay + 1.2, duration: 0.55, ease: 'backOut' }}
        />
        <motion.circle
          cx={0} cy={3} r={2.5}
          fill="rgba(200,245,200,0.9)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 1.32, duration: 0.35, ease: 'backOut' }}
        />
      </motion.g>
    </svg>
  );
}

/* ── Rising firefly ── */
function Fly({ x, startY, size, delay, dur }: {
  x: string; startY: string; size: number; delay: number; dur: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: x, top: startY,
        width: size, height: size,
        background: `radial-gradient(circle, rgba(134,212,120,0.95) 0%, transparent 70%)`,
        filter: `blur(${size * 0.4}px)`,
      }}
      animate={{
        y: [0, -70, -160, -260],
        x: [0, 20, -15, 30],
        opacity: [0, 0.9, 0.6, 0],
        scale: [0.4, 1.1, 0.8, 0.2],
      }}
      transition={{ delay, duration: dur, ease: 'easeOut', repeat: Infinity, repeatDelay: dur * 0.5 }}
    />
  );
}

/* ── Twinkling sparkle ── */
function Sparkle({ x, y, size, delay, dur }: {
  x: string; y: string; size: number; delay: number; dur: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: x, top: y, width: size, height: size,
        background: 'radial-gradient(circle, rgba(220,255,220,0.95) 0%, rgba(134,212,120,0.4) 40%, transparent 75%)',
        borderRadius: '50%',
      }}
      animate={{ opacity: [0, 1, 0], scale: [0.2, 1.3, 0.2] }}
      transition={{ delay, duration: dur, repeat: Infinity, repeatDelay: dur * 1.4, ease: 'easeInOut' }}
    />
  );
}

/* ── Expanding shockwave ring for finale ── */
function Shockwave({ delay, color }: { delay: number; color: string }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: '50%', top: '50%', border: `1.5px solid ${color}`,
        marginLeft: -2, marginTop: -2, width: 4, height: 4,
      }}
      initial={{ opacity: 0.9, scale: 1 }}
      animate={{ opacity: 0, scale: 160 }}
      transition={{ delay, duration: 1.1, ease: [0.15, 0.7, 0.3, 1] }}
    />
  );
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'in' | 'load' | 'burst' | 'exit'>('in');

  /* stable fireflies */
  const flies = useMemo(() => {
    const rand = rng(7);
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: `${rand() * 100}%`,
      startY: `${60 + rand() * 38}%`,
      size: rand() * 7 + 3,
      delay: rand() * 5,
      dur: rand() * 2.5 + 3,
    }));
  }, []);

  /* burst dots */
  const burst = useMemo(() =>
    Array.from({ length: 42 }, (_, i) => ({
      id: i,
      angle: (i / 42) * Math.PI * 2,
      dist: 110 + (i * 17) % 160,
      size: 3 + (i * 3) % 9,
      color: ['hsl(93,70%,64%)', 'hsl(142,60%,52%)', 'hsl(42,80%,66%)', 'hsl(170,60%,58%)'][i % 4],
    })), []);

  /* twinkling sparkles */
  const sparkles = useMemo(() => {
    const rand = rng(19);
    return Array.from({ length: 26 }, (_, i) => ({
      id: i,
      x: `${rand() * 100}%`,
      y: `${rand() * 100}%`,
      size: rand() * 3 + 1.5,
      delay: rand() * 4,
      dur: rand() * 1.2 + 1.2,
    }));
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('load'), 600);
    const t2 = setTimeout(() => {
      const start = Date.now();
      const id = setInterval(() => {
        const elapsed = Date.now() - start;
        const t = Math.min(1, elapsed / TOTAL_MS);
        /* smooth ease-in-out */
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        const val = eased * 100;
        setProgress(Math.round(val));
        if (val >= 99.5) {
          clearInterval(id);
          setProgress(100);
          setPhase('burst');
          setTimeout(() => {
            setPhase('exit');
            setTimeout(onComplete, 950);
          }, 650);
        }
      }, 16);
      return () => clearInterval(id);
    }, 600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete]);

  const isExit = phase === 'exit';
  const isBurst = phase === 'burst';

  /* progress arc */
  const ARCR = 48;
  const ARCCIRC = 2 * Math.PI * ARCR;
  const arcTip = {
    x: Math.cos(((progress / 100) * 360 - 90) * Math.PI / 180) * ARCR,
    y: Math.sin(((progress / 100) * 360 - 90) * Math.PI / 180) * ARCR,
  };

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden" style={{ background: '#020d05' }}>

      {/* ── EXIT curtain ── */}
      <AnimatePresence>
        {isExit && (
          <>
            <motion.div
              key="cu" className="absolute inset-x-0 top-0 z-40"
              style={{ height: '51%', background: 'hsl(142,55%,6%)', originY: 0 }}
              initial={{ scaleY: 1 }} animate={{ scaleY: 0 }}
              transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              key="cd" className="absolute inset-x-0 bottom-0 z-40"
              style={{ height: '51%', background: 'hsl(142,55%,6%)', originY: 1 }}
              initial={{ scaleY: 1 }} animate={{ scaleY: 0 }}
              transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
            />
            {/* Flash at seam */}
            <motion.div
              key="flash" className="absolute inset-x-0 z-40"
              style={{ top: '50%', height: 3, marginTop: -1.5, background: 'hsl(93,70%,72%)', boxShadow: '0 0 40px 12px hsl(93,70%,62%)' }}
              initial={{ opacity: 1, scaleX: 0 }} animate={{ opacity: [1, 1, 0], scaleX: [0, 1, 1] }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            />
          </>
        )}
      </AnimatePresence>

      {/* ── DEEP RADIAL BG ── */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 1.4 }}
        style={{
          background: 'radial-gradient(ellipse 75% 65% at 50% 50%, hsl(142,50%,8%) 0%, hsl(142,40%,4%) 50%, #010804 100%)',
        }}
      />

      {/* ── AURORA COLOR-SHIFT WASH ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none mix-blend-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: isExit ? 0 : [0, 0.5, 0.35, 0.5, 0.3] }}
        transition={{ duration: 6, times: [0, 0.2, 0.5, 0.75, 1], repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 35% 30%, hsla(93,70%,55%,0.25) 0%, transparent 60%), radial-gradient(ellipse 55% 50% at 68% 70%, hsla(160,65%,50%,0.22) 0%, transparent 60%)',
        }}
      />

      {/* ── TWINKLING SPARKLES ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {sparkles.map(s => <Sparkle key={s.id} {...s} />)}
      </div>

      {/* ── FINALE SHOCKWAVES ── */}
      <AnimatePresence>
        {isBurst && (
          <>
            <Shockwave delay={0} color="rgba(134,212,120,0.8)" />
            <Shockwave delay={0.1} color="rgba(200,245,180,0.6)" />
            <Shockwave delay={0.22} color="rgba(134,212,120,0.4)" />
          </>
        )}
      </AnimatePresence>

      {/* ── CONIC RAYS ── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }} animate={{ opacity: isExit ? 0 : 0.5 }}
        transition={{ duration: 2.5, delay: 0.2 }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          style={{
            width: 1200, height: 1200, borderRadius: '50%',
            background: `conic-gradient(from 0deg,
              transparent 0deg, rgba(60,160,60,0.055) 7deg, transparent 15deg,
              transparent 32deg, rgba(60,160,60,0.08) 39deg, transparent 47deg,
              transparent 65deg, rgba(60,160,60,0.04) 72deg, transparent 80deg,
              transparent 97deg, rgba(60,160,60,0.07) 104deg, transparent 112deg,
              transparent 130deg, rgba(60,160,60,0.05) 137deg, transparent 145deg,
              transparent 162deg, rgba(60,160,60,0.06) 169deg, transparent 177deg,
              transparent 195deg, rgba(60,160,60,0.05) 202deg, transparent 210deg,
              transparent 227deg, rgba(60,160,60,0.08) 234deg, transparent 242deg,
              transparent 260deg, rgba(60,160,60,0.04) 267deg, transparent 275deg,
              transparent 292deg, rgba(60,160,60,0.07) 299deg, transparent 307deg,
              transparent 325deg, rgba(60,160,60,0.06) 332deg, transparent 340deg,
              transparent 360deg)`,
          }}
        />
      </motion.div>

      {/* ── FULL-SCREEN DECORATIVE MANDALA ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg width="640" height="640" viewBox="-320 -320 640 640" overflow="visible">
          {/* Outermost slowly drifting ring */}
          <motion.g animate={{ rotate: -360 }} transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}>
            <Ring r={268} delay={0.2} dur={2.4} dashes="4 18" stroke="rgba(134,212,120,0.2)" />
          </motion.g>
          {/* Outer ornate ring with dots */}
          <motion.g animate={{ rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}>
            <Ring r={220} delay={0.4} dur={2.1} dots={24} stroke="rgba(134,212,120,0.22)" />
          </motion.g>
          {/* Mid ring */}
          <Ring r={170} delay={0.6} dur={1.8} dots={12} stroke="rgba(134,212,120,0.28)" dashes="5 5" />
          {/* 8 Kolam arms */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
            <Arm key={a} angleDeg={a - 90} delay={0.9 + i * 0.06} />
          ))}
          {/* Inner framing rings */}
          <Ring r={118} delay={1.35} dur={1.3} dots={8} stroke="rgba(134,212,120,0.32)" />
          <motion.g animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}>
            <Ring r={72} delay={1.6} dur={1.0} dashes="3 9" stroke="rgba(134,212,120,0.4)" sw={1.2} />
          </motion.g>
        </svg>
      </div>

      {/* ── FIREFLIES ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {flies.map(f => <Fly key={f.id} {...f} />)}
      </div>

      {/* ── AMBIENT GLOW (breathing) ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
        initial={{ opacity: 0 }} animate={{ opacity: isExit ? 0 : 1 }}
        transition={{ duration: 1.8, delay: 0.3 }}
      >
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            width: 360, height: 360, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(60,180,60,0.16) 0%, rgba(30,100,50,0.06) 50%, transparent 72%)',
            filter: 'blur(32px)',
          }}
        />
      </motion.div>

      {/* ── INITIAL FLASH-IN ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-50"
        style={{ background: 'radial-gradient(circle, rgba(220,255,220,0.9) 0%, transparent 65%)' }}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />

      {/* ── BURST PARTICLES ── */}
      <AnimatePresence>
        {isBurst && burst.map(d => (
          <motion.div
            key={d.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: d.size, height: d.size,
              background: d.color,
              left: '50%', top: '50%',
              marginLeft: -d.size / 2, marginTop: -d.size / 2,
              boxShadow: `0 0 ${d.size * 2}px ${d.color}`,
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(d.angle) * d.dist, y: Math.sin(d.angle) * d.dist, opacity: 0, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.2, 0.8, 0.4, 1] }}
          />
        ))}
      </AnimatePresence>
      {/* Burst central flash */}
      <AnimatePresence>
        {isBurst && (
          <motion.div
            key="bf"
            className="absolute pointer-events-none"
            style={{
              inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div style={{
              width: 200, height: 200, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(134,212,120,0.55) 0%, transparent 70%)',
              filter: 'blur(24px)',
            }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════
          MAIN CONTENT COLUMN — above all bg layers
          ══════════════════════════════════════════ */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none select-none"
        style={{ gap: 0 }}>

        {/* Leaf logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 1.0, ease: [0.22, 1.2, 0.36, 1] }}
          style={{ marginBottom: 20 }}
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
          >
            <Leaf delay={0.55} />
          </motion.div>
        </motion.div>

        {/* ESAN — per-letter spring flip, with continuous glow pulse */}
        <motion.div
          style={{ perspective: 700, display: 'flex', justifyContent: 'center' }}
          animate={{ filter: ['drop-shadow(0 0 18px rgba(134,212,120,0.35))', 'drop-shadow(0 0 34px rgba(134,212,120,0.65))', 'drop-shadow(0 0 18px rgba(134,212,120,0.35))'] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 2.3 }}
        >
          {'ESAN'.split('').map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 70, rotateX: -90, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{
                delay: 1.5 + i * 0.09,
                duration: 0.75,
                ease: [0.12, 1.5, 0.3, 1],
              }}
              style={{
                display: 'inline-block',
                fontFamily: 'Poppins, sans-serif',
                fontSize: 'clamp(52px, 9vw, 88px)',
                fontWeight: 900,
                letterSpacing: '0.06em',
                lineHeight: 1,
                color: 'transparent',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                backgroundImage: 'linear-gradient(150deg, hsl(93,80%,82%) 0%, hsl(93,70%,62%) 35%, hsl(142,60%,52%) 75%, hsl(93,65%,58%) 100%)',
                filter: 'drop-shadow(0 0 32px rgba(134,212,120,0.55)) drop-shadow(0 6px 4px rgba(0,0,0,0.7))',
              }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.div>

        {/* FOODS — letter-spacing expand */}
        <motion.div
          initial={{ opacity: 0, letterSpacing: '0.65em', y: 18 }}
          animate={{ opacity: 1, letterSpacing: '0.28em', y: 0 }}
          transition={{ delay: 1.88, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: 'clamp(20px, 3.8vw, 38px)',
            fontWeight: 700,
            color: 'hsl(142,30%,78%)',
            marginTop: 4,
          }}
        >
          FOODS
        </motion.div>

        {/* Shimmer line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 2.1, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          style={{
            marginTop: 16,
            width: 160,
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(134,212,120,0.65), transparent)',
          }}
        />

        {/* Tamil tagline */}
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 0.55, y: 0 }}
          transition={{ delay: 2.3, duration: 0.9 }}
          style={{
            marginTop: 10,
            fontFamily: 'Poppins, sans-serif',
            fontSize: 'clamp(9px, 1.4vw, 11px)',
            fontWeight: 600,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'hsl(142,38%,66%)',
            textAlign: 'center',
          }}
        >
          பாரம்பரிய உணவு · Thoothukudi
        </motion.p>

        {/* ── Circular progress ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.15, duration: 0.6, ease: 'backOut' }}
          style={{ marginTop: 28, position: 'relative', width: 100, height: 100 }}
        >
          <svg width="100" height="100" viewBox="-50 -50 100 100">
            <defs>
              <linearGradient id="ag" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="hsl(142,55%,45%)" />
                <stop offset="50%" stopColor="hsl(93,72%,65%)" />
                <stop offset="100%" stopColor="hsl(142,55%,45%)" />
              </linearGradient>
            </defs>
            {/* Track */}
            <circle cx={0} cy={0} r={ARCR} fill="none" stroke="rgba(134,212,120,0.1)" strokeWidth={3} />
            {/* Arc fill */}
            <circle
              cx={0} cy={0} r={ARCR}
              fill="none"
              stroke="url(#ag)"
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={ARCCIRC}
              strokeDashoffset={ARCCIRC * (1 - progress / 100)}
              transform="rotate(-90)"
              style={{ transition: 'stroke-dashoffset 0.12s linear', filter: 'drop-shadow(0 0 5px rgba(134,212,120,0.7))' }}
            />
            {/* Glowing tip */}
            {progress > 1 && (
              <circle
                cx={arcTip.x} cy={arcTip.y} r={4}
                fill="hsl(93,72%,76%)"
                style={{ filter: 'drop-shadow(0 0 6px hsl(93,72%,64%))' }}
              />
            )}
            {/* Center % text */}
            <text
              x={0} y={5}
              textAnchor="middle"
              fontFamily="Poppins, sans-serif"
              fontSize={13}
              fontWeight={700}
              fill="rgba(200,245,200,0.75)"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {progress}%
            </text>
          </svg>

          {/* Status label */}
          <motion.div
            style={{
              position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
              marginTop: 12, whiteSpace: 'nowrap',
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(10px, 1.2vw, 11px)',
              fontWeight: 500,
              color: 'rgba(200,240,200,0.38)',
              letterSpacing: '0.06em',
              textAlign: 'center',
            }}
          >
            {progress < 35 ? 'Gathering the finest herbs…' :
             progress < 70 ? 'Blending ancient recipes…' :
             progress < 96 ? 'Almost ready…' : '✦ Welcome'}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
