import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, ShieldCheck, Leaf, Clock, ArrowDown, ShoppingBag, BookOpen } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import heroImg from '@assets/hero-bg.png';

function AnimatedHeadline() {
  const lines: { text: string; accent?: boolean }[] = [
    { text: 'Nature\'s Best,' },
    { text: 'Crafted with' },
    { text: 'Ancient', accent: true },
    { text: 'Wisdom.' },
  ];

  return (
    <h1 className="mb-8" aria-label="Nature's Best, Crafted with Ancient Wisdom.">
      {lines.map((line, li) => (
        <div key={li} className="overflow-hidden leading-[1.04] mb-0.5">
          <motion.span
            initial={{ y: '115%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.08 + li * 0.16,
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(34px, 8vw, 92px)',
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
              color: line.accent ? 'hsl(93, 72%, 68%)' : '#F0FFF4',
              textShadow: line.accent
                ? '0 0 40px rgba(120,200,80,0.4), 0 2px 12px rgba(0,0,0,0.5)'
                : '0 2px 16px rgba(0,0,0,0.55)',
            }}
          >
            {line.text}
          </motion.span>
        </div>
      ))}
    </h1>
  );
}

function Badge({
  icon, title, sub, delay, bg,
}: {
  icon: React.ReactNode; title: string; sub: string; delay: number; bg: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, scale: 1.03 }}
      className="flex items-center gap-3 px-4 py-3 rounded-2xl cursor-default"
      style={{
        background: 'rgba(240,255,244,0.1)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.18)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.15)',
      }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: bg, boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}
      >
        {icon}
      </div>
      <div>
        <p className="font-bold text-sm leading-none mb-0.5"
          style={{ color: '#F0FFF4', fontFamily: 'Poppins,sans-serif' }}>
          {title}
        </p>
        <p className="text-xs leading-none"
          style={{ color: 'rgba(240,255,244,0.6)', fontFamily: 'Poppins,sans-serif' }}>
          {sub}
        </p>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imgY      = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const textY     = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const overlayOp = useTransform(scrollYProgress, [0, 0.7], [0.82, 0.96]);
  const waveFill  = theme === 'dark' ? 'hsl(142,18%,7%)' : 'hsl(120,40%,98%)';

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
      style={{ background: 'hsl(142,55%,8%)' }}
    >
      {/* PARALLAX IMAGE */}
      <motion.div className="absolute inset-0 z-0" style={{ y: imgY }}>
        <img
          src={heroImg}
          alt="Traditional South Indian kitchen with natural herbs and spices"
          className="w-full h-full object-cover object-center scale-110"
        />
      </motion.div>

      {/* DARK OVERLAY */}
      <motion.div className="absolute inset-0 z-[1]" style={{ opacity: overlayOp }}>
        <div
          className="w-full h-full"
          style={{
            background: `linear-gradient(
              108deg,
              rgba(2,20,8,0.92) 0%,
              rgba(5,25,12,0.82) 35%,
              rgba(5,25,12,0.55) 60%,
              rgba(5,25,12,0.18) 80%,
              transparent 100%
            )`,
          }}
        />
      </motion.div>

      {/* Green glow */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 10% 85%, rgba(34,105,58,0.22) 0%, transparent 65%),' +
            'radial-gradient(ellipse 40% 45% at 0% 50%, rgba(80,160,60,0.1) 0%, transparent 60%)',
        }}
      />

      <div
        className="absolute top-0 left-0 right-0 z-[1] h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(2,20,8,0.45) 0%, transparent 100%)' }}
      />

      {/* CONTENT */}
      <motion.div
        className="relative z-10 container mx-auto px-5 md:px-14 pt-24 sm:pt-28 pb-12 sm:pb-20 flex flex-col justify-between min-h-[100dvh]"
        style={{ y: textY }}
      >
        <div className="flex-1 flex flex-col justify-center max-w-3xl">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 self-start"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em]"
              style={{
                background: 'rgba(80,160,60,0.18)',
                color: 'hsl(93,72%,72%)',
                border: '1px solid rgba(80,160,60,0.3)',
                backdropFilter: 'blur(10px)',
                fontFamily: 'Poppins,sans-serif',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full inline-block animate-pulse"
                style={{ background: 'hsl(93,72%,65%)' }}
              />
              Handcrafted in South India · பாரம்பரிய உணவு
            </span>
          </motion.div>

          {/* Headline */}
          <AnimatedHeadline />

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.82, duration: 0.65 }}
            className="text-base md:text-xl max-w-lg mb-6 md:mb-10 leading-relaxed"
            style={{
              color: 'rgba(240,255,244,0.72)',
              fontFamily: 'Poppins,sans-serif',
              fontWeight: 400,
              textShadow: '0 1px 8px rgba(0,0,0,0.4)',
            }}
          >
            Traditional health mixes, herbal powders, and natural food products crafted with{' '}
            <em style={{ fontStyle: 'normal', color: 'hsl(93,72%,68%)', fontWeight: 600 }}>
              ancient Siddha wisdom
            </em>
            {' '}— pure ingredients, no preservatives, for your family's wellness.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.55 }}
            className="flex flex-wrap gap-2.5 mb-6 md:mb-14"
          >
            <motion.a
              href="#products"
              whileHover={{ scale: 1.04, boxShadow: '0 14px 44px rgba(34,105,58,0.45)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 md:px-7 h-11 md:h-14 rounded-full font-bold text-sm md:text-base cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, hsl(142,55%,38%), hsl(142,55%,28%))',
                color: '#F0FFF4',
                fontFamily: 'Poppins,sans-serif',
                boxShadow: '0 8px 28px rgba(34,105,58,0.35), inset 0 1px 0 rgba(255,255,255,0.18)',
                textDecoration: 'none',
              }}
            >
              <ShoppingBag size={18} />
              Shop Now
            </motion.a>

            <motion.a
              href="#products"
              whileHover={{ scale: 1.04, background: 'rgba(240,255,244,0.22)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 md:px-7 h-11 md:h-14 rounded-full font-bold text-sm md:text-base cursor-pointer"
              style={{
                background: 'rgba(240,255,244,0.12)',
                color: '#F0FFF4',
                fontFamily: 'Poppins,sans-serif',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1.5px solid rgba(240,255,244,0.28)',
                textDecoration: 'none',
              }}
            >
              Explore Products
            </motion.a>

            <motion.a
              href="#story"
              whileHover={{ scale: 1.04, color: 'hsl(93,72%,68%)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 md:px-7 h-11 md:h-14 rounded-full font-semibold text-sm md:text-base cursor-pointer hidden sm:inline-flex"
              style={{
                color: 'rgba(240,255,244,0.7)',
                fontFamily: 'Poppins,sans-serif',
                background: 'transparent',
                border: '1.5px solid rgba(240,255,244,0.22)',
                textDecoration: 'none',
              }}
            >
              <BookOpen size={17} />
              Our Story
            </motion.a>
          </motion.div>

          {/* Trust badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Badge delay={1.2} bg="hsl(142,55%,38%)"
              icon={<Star size={16} strokeWidth={2} style={{ color: '#F0FFF4' }} fill="#F0FFF4" />}
              title="5.0 Rating" sub="Trusted by families" />
            <Badge delay={1.3} bg="hsl(93,45%,42%)"
              icon={<Leaf size={16} strokeWidth={2} style={{ color: '#F0FFF4' }} fill="#F0FFF4" />}
              title="100% Natural" sub="No preservatives" />
            <Badge delay={1.4} bg="hsl(142,50%,32%)"
              icon={<ShieldCheck size={16} strokeWidth={2} style={{ color: '#F0FFF4' }} />}
              title="FSSAI Certified" sub="Safe for all ages" />
            <Badge delay={1.5} bg="hsl(42,60%,42%)"
              icon={<Clock size={16} strokeWidth={2} style={{ color: '#F0FFF4' }} />}
              title="Traditional" sub="Ancient recipes" />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="hidden sm:flex flex-col items-start gap-2 mt-10"
        >
          <span
            className="text-xs font-semibold tracking-[0.22em] uppercase"
            style={{ color: 'rgba(240,255,244,0.45)', fontFamily: 'Poppins,sans-serif' }}
          >
            Scroll to discover
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={18} style={{ color: 'rgba(240,255,244,0.5)' }} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-[2]" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" style={{ width: '100%', height: 72 }}>
          <path
            d="M0,52 C200,8 400,68 720,44 C960,22 1200,66 1440,36 L1440,72 L0,72 Z"
            fill={waveFill}
          />
        </svg>
      </div>
    </section>
  );
}
