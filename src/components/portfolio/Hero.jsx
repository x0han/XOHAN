import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const LETTERS = ['X', 'O', 'H', 'A', 'N'];

function OrbitalRing({ prefersReducedMotion }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={
        prefersReducedMotion
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 1.28, y: -72 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[58%] sm:-translate-y-[56%] w-[min(86vw,460px)] sm:w-[min(72vw,580px)] lg:w-[min(54vw,660px)] aspect-square flex items-center justify-center"
    >
      {/* Deep atmospheric corona */}
      <div
        className="absolute inset-[-18%] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(59,130,246,0.22) 0%, rgba(37,99,235,0.12) 38%, rgba(6,182,212,0.06) 58%, transparent 72%)',
          filter: 'blur(36px)',
        }}
      />

      {/* Inner eclipse depth disc */}
      <div
        className="absolute inset-[6%] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(7,10,18,0.92) 48%, rgba(37,99,235,0.14) 88%, transparent 100%)',
        }}
      />

      {/* Outer neon bloom ring */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full overflow-visible"
        style={{ filter: 'blur(10px)' }}
      >
        <defs>
          <linearGradient id="xohan-bloom-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="200"
          r="182"
          fill="none"
          stroke="url(#xohan-bloom-grad)"
          strokeWidth="9"
          opacity="0.85"
        />
      </svg>

      {/* Crisp white-hot orbital core ring */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full overflow-visible"
        style={{
          filter:
            'drop-shadow(0 0 10px rgba(96,165,250,0.9)) drop-shadow(0 0 28px rgba(59,130,246,0.55))',
        }}
      >
        <defs>
          <linearGradient id="xohan-core-grad" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="35%" stopColor="#93C5FD" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="200"
          r="182"
          fill="none"
          stroke="url(#xohan-core-grad)"
          strokeWidth="1.75"
        />
      </svg>

      {/* Sweeping specular orbital light */}
      {!prefersReducedMotion && (
        <motion.svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full overflow-visible"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{
            filter:
              'drop-shadow(0 0 14px rgba(255,255,255,0.95)) drop-shadow(0 0 32px rgba(6,182,212,0.8))',
          }}
        >
          <defs>
            <linearGradient id="xohan-sweep-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0" />
              <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="182"
            fill="none"
            stroke="url(#xohan-sweep-grad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="210 940"
          />
        </motion.svg>
      )}
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const yContent = useTransform(scrollY, [0, 600], [0, 80]);
  const opacityContent = useTransform(scrollY, [0, 480], [1, 0]);

  const scrollToSection = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={ref}
      className="relative hero-full flex flex-col items-center justify-center overflow-hidden bg-[#070A12] px-6 pt-24 pb-16"
    >
      {/* Subtle radial depth backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 45%, rgba(37,99,235,0.12) 0%, rgba(7,10,18,0) 70%)',
        }}
      />

      {/* Glowing orbital ring centerpiece */}
      <OrbitalRing prefersReducedMotion={prefersReducedMotion} />

      {/* Centered hero content */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: yContent, opacity: opacityContent }}
        className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center mt-8 sm:mt-12"
      >
        {/* Oversized widely-spaced X O H A N typography with light-reveal */}
        <div className="relative inline-flex items-center justify-center">
          <h1
            aria-label="XOHAN"
            className="font-display font-medium uppercase text-white select-none flex items-center justify-center gap-[clamp(1.1rem,5vw,5.25rem)] leading-none"
            style={{
              fontSize: 'clamp(2.85rem, 9.2vw, 8.25rem)',
              letterSpacing: '0',
              textShadow:
                '0 0 36px rgba(59,130,246,0.32), 0 0 12px rgba(255,255,255,0.16)',
            }}
          >
            {LETTERS.map((char, index) => (
              <motion.span
                key={char}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                    : { opacity: 0, y: 16, scale: 0.92, filter: 'blur(16px)' }
                }
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.05,
                  delay: prefersReducedMotion ? 0 : 0.42 + index * 0.11,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            ))}
          </h1>

          {/* Moving light-sweep shimmer across wordmark on entrance */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%', opacity: 0 }}
              animate={{ x: '130%', opacity: [0, 0.75, 0] }}
              transition={{ duration: 1.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 w-1/3"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(147,197,253,0.28) 50%, transparent 100%)',
                filter: 'blur(18px)',
              }}
            />
          )}
        </div>

        {/* Supporting tagline */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-8 sm:mt-10 font-sans text-xs sm:text-sm md:text-[15px] uppercase tracking-[0.26em] text-white/65 max-w-xl"
        >
          Crafting Digital Experiences &amp; Brand Identities
        </motion.p>

        {/* Primary CTA buttons */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 1.28,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection('#portfolio')}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#070A12] font-sans font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 hover:bg-blue-50 hover:-translate-y-0.5 shadow-[0_0_28px_rgba(59,130,246,0.35)] hover:shadow-[0_0_40px_rgba(59,130,246,0.55)]"
          >
            <span>View My Work</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('#contact')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-md text-white/90 font-sans font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white hover:-translate-y-0.5 shadow-[0_0_20px_rgba(7,10,18,0.6)] hover:shadow-[0_0_26px_rgba(59,130,246,0.28)]"
          >
            <span>Hire Me</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Subtle scroll indicator */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: prefersReducedMotion ? 0 : 1.8, duration: 0.9 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <div className="relative w-px h-10 bg-white/10 overflow-hidden">
          {!prefersReducedMotion && (
            <motion.div
              className="absolute top-0 w-full bg-gradient-to-b from-blue-400 to-cyan-400"
              animate={{ height: ['0%', '100%'], top: ['0%', '100%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}
