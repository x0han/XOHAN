import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Users, Code, Server, TrendingUp,
  Briefcase, Trophy, Star, Rocket,
  ArrowRight,
} from 'lucide-react';

const INTER = "'Inter', sans-serif";
const PODIUM = "'FSP DEMO - PODIUM Sharp 4.11','Space Grotesk',sans-serif";
const INK = '#09090B';
const MUTED = '#52525B';

const CAPABILITIES = [
  {
    id: 'uiux',
    icon: Users,
    label: 'UI/UX Design',
    detail: 'Clean, user-focused interfaces and design systems crafted for web and apps.',
  },
  {
    id: 'webapp',
    icon: Code,
    label: 'Web & App Development',
    detail: 'Responsive websites and custom applications built for both mobile and desktop.',
  },
  {
    id: 'automation',
    icon: Server,
    label: 'Discord Bot Automation',
    detail: 'Custom bots, slash commands, and automated workflows tailored to your server.',
  },
  {
    id: 'community',
    icon: TrendingUp,
    label: 'Discord Server & Community Setup',
    detail: 'Structured server architecture, roles, permissions, and scalable community systems.',
  },
];

const ABOUT_STATS = [
  { id: 'projects', icon: Briefcase, to: 300, sfx: '+', label: 'PROJECTS' },
  { id: 'retention', icon: Trophy, to: 95, sfx: '%', label: 'CLIENT RETENTION' },
  { id: 'years', icon: Star, to: 6, sfx: '+', label: 'YEARS OF EXCELLENCE' },
  { id: 'passion', icon: Rocket, to: 100, sfx: '%', label: 'PASSION-DRIVEN' },
];

/**
 * Animated count-up number triggered when the section enters the viewport.
 */
function AnimatedStatNumber({ to, sfx, active }) {
  const shouldReduceMotion = useReducedMotion();
  const [val, setVal] = useState(shouldReduceMotion ? to : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVal(to);
      return;
    }
    if (!active) return;

    let frameId;
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * to));
      if (p < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(step);
  }, [active, to, shouldReduceMotion]);

  return (
    <span>
      {val}
      {sfx}
    </span>
  );
}

/**
 * Full-screen interactive About XOHAN section with clean light architectural background
 * (#F2F2F4 + subtle diagonal light bands) and balanced, reference-proportioned UI.
 */
export default function AboutSection({ onNavigate, topSlot = null }) {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [activeCap, setActiveCap] = useState(null);
  const [hoveredStat, setHoveredStat] = useState(null);
  const [ctaHovered, setCtaHovered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleLearnMore = () => {
    if (onNavigate) {
      onNavigate('#skills');
    } else {
      document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="kinetic-section"
      aria-label="About Xohan"
      style={{
        background: '#F2F2F4',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        color: INK,
      }}
    >
      {/* ─── TOP DIVIDER: Preserved Dark Monochrome MarqueeBand ─── */}
      {topSlot && (
        <div style={{ position: 'relative', zIndex: 10, flexShrink: 0 }}>
          {topSlot}
        </div>
      )}

      {/* ─── SUBTLE LIGHT ARCHITECTURAL BACKGROUND (Preserved) ─── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-30%',
            right: '12%',
            width: '12%',
            height: '180%',
            background: 'rgba(9,9,11,0.025)',
            transform: 'rotate(34deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '-30%',
            right: '24%',
            width: '5.5%',
            height: '180%',
            background: 'rgba(255,255,255,0.6)',
            transform: 'rotate(34deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '-30%',
            right: '36%',
            width: '3%',
            height: '180%',
            background: 'rgba(9,9,11,0.015)',
            transform: 'rotate(34deg)',
          }}
        />
      </div>

      {/* ─── MAIN STAGE (Vertically centered for balanced composition) ─── */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          zIndex: 2,
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            width: '100%',
            margin: '0 auto',
            padding: 'clamp(1.25rem, 2.8vh, 2.5rem) clamp(1.5rem, 5vw, 4rem)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* ══════════ LEFT COLUMN ══════════ */}
            <div
              className="lg:col-span-5"
              style={{
                position: 'relative',
              }}
            >
              {/* Oversized Ghost Outlined Watermark "XOHAN" behind headline */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-0.85rem',
                  left: '-0.35rem',
                  fontFamily: PODIUM,
                  fontSize: 'clamp(4.25rem, 11.5vw, 8.75rem)',
                  color: 'transparent',
                  WebkitTextStroke: '1.5px rgba(9,9,11,0.06)',
                  textTransform: 'uppercase',
                  lineHeight: 0.92,
                  userSelect: 'none',
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                  zIndex: 0,
                  opacity: inView ? 1 : 0,
                  transition: 'opacity 1s ease 0.15s',
                }}
              >
                XOHAN
              </div>

              {/* Inline L-bracket top leg (hangs left so ABOUT XOHAN aligns with 1280px grid) */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem',
                }}
              >
                {/* Top horizontal leg + attached vertical leg hanging outside left edge (md+ only) */}
                <span
                  aria-hidden="true"
                  className="hidden md:block"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    right: '100%',
                    marginRight: '0.85rem',
                    width: 'clamp(22px, 2.2vw, 34px)',
                    height: '1px',
                    background: 'rgba(9,9,11,0.45)',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '1px',
                      height: 'clamp(120px, 15vh, 165px)',
                      background: 'rgba(9,9,11,0.45)',
                      display: 'block',
                    }}
                  />
                </span>
                <span
                  style={{
                    fontFamily: INTER,
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.24em',
                    color: '#27272A',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}
                >
                  ABOUT XOHAN
                </span>
                <span
                  style={{
                    height: '1px',
                    flex: 1,
                    maxWidth: 'clamp(120px, 15vw, 220px)',
                    background: 'rgba(9,9,11,0.42)',
                    display: 'block',
                  }}
                />
              </motion.div>

              {/* DIGITAL ARCHITECT. Headline */}
              <motion.h2
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  fontFamily: INTER,
                  fontWeight: 900,
                  fontSize: 'clamp(2.5rem, 4.35vw, 3.85rem)',
                  lineHeight: 0.92,
                  letterSpacing: '-0.035em',
                  textTransform: 'uppercase',
                  margin: 0,
                  marginBottom: '1.35rem',
                }}
              >
                <span style={{ display: 'block', color: INK }}>DIGITAL</span>
                <span style={{ display: 'block', color: '#58585F' }}>
                  ARCHITECT<span style={{ color: INK }}>.</span>
                </span>
              </motion.h2>

              {/* Subtitle with left vertical bar */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'flex',
                  alignItems: 'stretch',
                  gap: '0.95rem',
                  marginBottom: '1.55rem',
                  maxWidth: '470px',
                }}
              >
                <span style={{ width: '2px', background: INK, flexShrink: 0 }} />
                <p
                  style={{
                    fontFamily: INTER,
                    fontSize: 'clamp(0.86rem, 0.98vw, 0.98rem)',
                    lineHeight: 1.6,
                    color: '#27272A',
                    margin: 0,
                    fontWeight: 400,
                  }}
                >
                  Designing intuitive UI/UX, websites, and mobile or desktop apps — alongside custom Discord bot automation and community setups.
                </p>
              </motion.div>

              {/* 4 Interactive Capability Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '445px', marginBottom: '1.8rem' }}>
                {CAPABILITIES.map((cap, idx) => {
                  const Icon = cap.icon;
                  const isActive = activeCap === cap.id;
                  return (
                    <motion.div
                      key={cap.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.45, delay: 0.22 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveCap(isActive ? null : cap.id)}
                        onMouseEnter={() => setActiveCap(cap.id)}
                        onMouseLeave={() => setActiveCap(null)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1.05rem',
                          padding: '0.62rem 0.15rem',
                          background: 'transparent',
                          border: 'none',
                          borderBottom: '1px solid rgba(9,9,11,0.1)',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span
                          style={{
                            width: '58px',
                            height: '34px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            borderRadius: '7px',
                            background: isActive
                              ? INK
                              : 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(232,232,238,0.92) 100%)',
                            color: isActive ? '#FFFFFF' : INK,
                            border: isActive ? `1px solid ${INK}` : '1px solid rgba(9,9,11,0.09)',
                            boxShadow: isActive
                              ? '0 6px 16px rgba(9,9,11,0.18)'
                              : '0 3px 10px rgba(0,0,0,0.04)',
                            transform: isActive ? 'skewX(-22deg) translateX(3px)' : 'skewX(-22deg)',
                            transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        >
                          <Icon style={{ width: 16, height: 16, strokeWidth: 2, transform: 'skewX(22deg)' }} />
                        </span>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              fontFamily: INTER,
                              fontSize: 'clamp(0.86rem, 0.95vw, 0.95rem)',
                              fontWeight: isActive ? 600 : 500,
                              color: isActive ? INK : '#27272A',
                              transform: isActive ? 'translateX(3px)' : 'translateX(0)',
                              transition: 'all 0.25s ease',
                            }}
                          >
                            {cap.label}
                          </div>
                          {isActive && (
                            <div
                              style={{
                                fontFamily: INTER,
                                fontSize: '0.73rem',
                                color: MUTED,
                                marginTop: '0.14rem',
                                lineHeight: 1.35,
                              }}
                            >
                              {cap.detail}
                            </div>
                          )}
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              {/* Learn More Button + 7 Parallel Trailing Diagonal Slash Bars */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  paddingLeft: '0.35rem',
                }}
              >
                <button
                  type="button"
                  onClick={handleLearnMore}
                  onMouseEnter={() => setCtaHovered(true)}
                  onMouseLeave={() => setCtaHovered(false)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '40px',
                    padding: '0 1.85rem',
                    background: ctaHovered
                      ? 'linear-gradient(180deg, #27272A 0%, #09090B 100%)'
                      : 'linear-gradient(180deg, #18181B 0%, #09090B 100%)',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255,255,255,0.16)',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transform: 'skewX(-28deg)',
                    boxShadow: ctaHovered
                      ? '0 10px 24px rgba(9,9,11,0.28)'
                      : '0 6px 16px rgba(9,9,11,0.16)',
                    transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      transform: 'skewX(28deg)',
                      fontFamily: INTER,
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      letterSpacing: '0.02em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      style={{
                        width: 15,
                        height: 15,
                        transform: ctaHovered ? 'translateX(4px)' : 'translateX(0)',
                        transition: 'transform 0.25s ease',
                      }}
                    />
                  </span>
                </button>

                <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  {[0.88, 0.72, 0.58, 0.44, 0.32, 0.2, 0.1].map((op, i) => (
                    <span
                      key={i}
                      style={{
                        display: 'block',
                        width: '8px',
                        height: '40px',
                        borderRadius: '1px',
                        background: INK,
                        opacity: ctaHovered ? Math.min(1, op + 0.14) : op,
                        transform: ctaHovered ? 'skewX(-28deg) translateX(3px)' : 'skewX(-28deg)',
                        transition: `all 0.25s ease ${i * 22}ms`,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            {/* ══════════ RIGHT COLUMN ══════════ */}
            <div
              className="lg:col-span-7"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2.75rem',
                paddingTop: 'clamp(0rem, 2.5vh, 1.75rem)',
              }}
            >
              {/* Floating Chamfered Stats Bar */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'relative',
                  width: '100%',
                  filter: 'drop-shadow(0 20px 40px rgba(9,9,11,0.09))',
                }}
              >
                <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
                  <defs>
                    <clipPath id="about-stats-glass-clip" clipPathUnits="objectBoundingBox">
                      <path d="M 0.058 0.004 C 0.044 0.004, 0.036 0.018, 0.030 0.068 L 0.004 0.855 C 0.001 0.945, 0.007 0.996, 0.020 0.996 L 0.988 0.996 C 0.995 0.996, 0.999 0.960, 0.999 0.900 L 0.999 0.098 C 0.999 0.038, 0.995 0.004, 0.988 0.004 Z" />
                    </clipPath>
                  </defs>
                </svg>

                <div
                  style={{
                    position: 'relative',
                    clipPath: 'url(#about-stats-glass-clip)',
                    background: 'linear-gradient(125deg, rgba(255,255,255,0.52) 0%, rgba(244,244,247,0.34) 55%, rgba(255,255,255,0.50) 100%)',
                    backdropFilter: 'blur(22px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(22px) saturate(160%)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -1px 0 rgba(9,9,11,0.06)',
                    padding: 'clamp(1.35rem, 2.6vh, 2rem) clamp(0.75rem, 1.4vw, 1.25rem) clamp(1.35rem, 2.6vh, 2rem) clamp(1.35rem, 2.2vw, 2rem)',
                  }}
                >
                  {/* Crisp glass rim + top-left specular highlight */}
                  <svg
                    viewBox="0 0 1000 1000"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
                  >
                    <path
                      d="M 58 4 C 44 4, 36 18, 30 68 L 4 855 C 1 945, 7 996, 20 996 L 988 996 C 995 996, 999 960, 999 900 L 999 98 C 999 38, 995 4, 988 4 Z"
                      fill="none"
                      stroke="rgba(255,255,255,0.88)"
                      strokeWidth="2.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: '3.5%',
                      width: '22%',
                      height: '2px',
                      background: 'linear-gradient(90deg, rgba(255,255,255,1), rgba(255,255,255,0))',
                      pointerEvents: 'none',
                    }}
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 items-center">
                    {ABOUT_STATS.map((st, idx) => {
                      const Icon = st.icon;
                      const isHovered = hoveredStat === st.id;
                      const borderCls = [
                        idx % 2 === 0 ? 'border-r border-zinc-900/10 sm:border-r-0' : '',
                        idx < 2 ? 'border-b border-zinc-900/10 sm:border-b-0 pb-3 sm:pb-1' : 'pt-1 sm:pt-1',
                        idx < ABOUT_STATS.length - 1 ? 'sm:border-r sm:border-zinc-900/15' : '',
                      ].join(' ');
                      return (
                        <div
                          key={st.id}
                          onMouseEnter={() => setHoveredStat(st.id)}
                          onMouseLeave={() => setHoveredStat(null)}
                          className={borderCls}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            padding: '0.25rem 0.35rem',
                            transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                            transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                            cursor: 'default',
                            minWidth: 0,
                          }}
                        >
                          <Icon
                            style={{
                              width: 24,
                              height: 24,
                              color: INK,
                              fill: st.id === 'years' || st.id === 'passion' ? INK : 'none',
                              strokeWidth: 2,
                              marginBottom: '0.45rem',
                              transform: isHovered ? 'scale(1.12)' : 'scale(1)',
                              transition: 'transform 0.25s ease',
                            }}
                          />
                          <div
                            style={{
                              fontFamily: INTER,
                              fontWeight: 800,
                              fontSize: 'clamp(1.75rem, 2.6vw, 2.45rem)',
                              lineHeight: 1.05,
                              letterSpacing: '-0.03em',
                              color: INK,
                            }}
                          >
                            <AnimatedStatNumber to={st.to} sfx={st.sfx} active={inView} />
                          </div>
                          <div
                            style={{
                              fontFamily: INTER,
                              fontSize: 'clamp(0.46rem, 0.52vw, 0.58rem)',
                              fontWeight: 600,
                              letterSpacing: '0.03em',
                              color: '#3F3F46',
                              textTransform: 'uppercase',
                              marginTop: '0.35rem',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {st.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

              {/* Bio Copy + Animated SVG Signature + 4.9 Rating Badge */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  maxWidth: '610px',
                  marginLeft: 'clamp(0rem, 2vw, 2.25rem)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'stretch',
                    gap: '1.1rem',
                    marginBottom: '1.3rem',
                  }}
                >
                  <span style={{ width: '1.5px', background: INK, flexShrink: 0 }} />
                  <p
                    style={{
                      fontFamily: INTER,
                      fontSize: 'clamp(0.9rem, 1.02vw, 1.02rem)',
                      lineHeight: 1.75,
                      color: '#27272A',
                      margin: 0,
                    }}
                  >
                    I&apos;m <strong style={{ color: INK, fontWeight: 700 }}>Rowson Khan</strong>, a UI/UX designer and full-stack developer operating as{' '}
                    <strong style={{ color: INK, fontWeight: 700 }}>XOHAN</strong>. I design and build modern websites, mobile and desktop applications, and digital interfaces — alongside custom Discord bot automation and structured server setups built to scale.
                  </p>
                </div>

                {/* Animated SVG Handwritten "Xohan" Signature + Horizontal Line + 4.9 Rating */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', paddingLeft: '0.85rem' }}>
                  <svg
                    viewBox="0 0 150 52"
                    style={{ width: '132px', height: '46px', overflow: 'visible', flexShrink: 0 }}
                    aria-label="Xohan signature"
                  >
                    <motion.path
                      d="M12 43 C24 30, 40 13, 55 7"
                      fill="none"
                      stroke="#27272A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.45, delay: 0.42, ease: 'easeOut' }}
                    />
                    <motion.path
                      d="M21 9 C28 22, 35 35, 43 45"
                      fill="none"
                      stroke="#27272A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.58, ease: 'easeOut' }}
                    />
                    <motion.path
                      d="M44 31 C40 31, 38 38, 44 38 C50 38, 52 29, 46 29 C53 29, 58 20, 60 12 C58 23, 55 34, 55 38 C58 32, 63 29, 66 32 C67 35, 66 38, 70 38 C75 38, 80 30, 76 29 C72 28, 70 37, 76 37 C79 37, 81 33, 82 31 C82 34, 83 37, 87 37 C91 37, 94 31, 97 31 C99 31, 98 37, 102 37 C106 37, 110 31, 114 31 C116 31, 116 37, 122 36 C128 35, 136 33, 145 33"
                      fill="none"
                      stroke="#27272A"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.9, delay: 0.72, ease: 'easeInOut' }}
                    />
                  </svg>

                  <span style={{ flex: 1, height: '1px', background: 'rgba(9,9,11,0.2)', display: 'block' }} />

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '9999px',
                      background: '#FFFFFF',
                      border: '1px solid rgba(9,9,11,0.12)',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                      flexShrink: 0,
                    }}
                  >
                    <Star style={{ width: 12, height: 12, color: INK, fill: INK }} />
                    <span style={{ fontFamily: INTER, fontSize: '0.72rem', fontWeight: 700, color: INK }}>4.9</span>
                    <span style={{ fontFamily: INTER, fontSize: '0.62rem', fontWeight: 500, color: MUTED, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      Rating
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
