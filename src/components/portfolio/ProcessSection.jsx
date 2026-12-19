import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, Layers, PenTool, Settings, Headphones } from 'lucide-react';

const INTER = "'Inter', sans-serif";
const PODIUM = "'FSP DEMO - PODIUM Sharp 4.11','Space Grotesk',sans-serif";
const INK = '#09090B';
const MUTED = '#52525B';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'DISCOVERY',
    desc: "Understanding your vision, requirements, and goals — whether it's a website, mobile or desktop app, or Discord community.",
    Icon: Search,
  },
  {
    num: '02',
    title: 'ARCHITECTURE',
    desc: 'Planning the project structure, defining key features, and establishing a clear technical and visual direction.',
    Icon: Layers,
  },
  {
    num: '03',
    title: 'DESIGN & BUILD',
    desc: 'Moving into UI/UX design and development — focusing on usability, functionality, and visual quality across platforms.',
    Icon: PenTool,
  },
  {
    num: '04',
    title: 'CONFIGURATION',
    desc: 'Configuring integrations, custom Discord bots, automation workflows, and testing every system to work reliably.',
    Icon: Settings,
  },
  {
    num: '05',
    title: 'DELIVERY & SUPPORT',
    desc: 'Delivering the completed solution with proper guidance, walkthroughs, and dependable ongoing support.',
    Icon: Headphones,
  },
];

/**
 * Full-screen interactive How I Work / Process section (#process) featuring:
 * - Consistent L-bracket eyebrow, ghost watermark, and vertical-bar subtitle
 * - 5-column horizontal process grid with an interactive slanted dark spotlight card
 * - Connected bottom icon timeline synchronized with step hover/click
 */
export default function ProcessSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [activeIdx, setActiveIdx] = useState(2); // Default spotlight on step 03 (Design & Build)

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.16 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="kinetic-section"
      aria-label="How I Work"
      style={{
        background: '#F2F2F4',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        color: INK,
      }}
    >
      {/* ─── Subtle Light Diagonal Architectural Bands ─── */}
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
            right: '11%',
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
            background: 'rgba(255,255,255,0.62)',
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

      {/* ─── Main Content Container (1280px grid matching all sections) ─── */}
      <div
        style={{
          maxWidth: 1280,
          width: '100%',
          margin: '0 auto',
          padding: 'clamp(1.5rem, 3.2vh, 2.75rem) clamp(1.5rem, 5vw, 4rem)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* ══════════ HEADER BLOCK ══════════ */}
        <div
          style={{
            position: 'relative',
            marginBottom: 'clamp(1.75rem, 3.8vh, 3rem)',
          }}
        >
          {/* Oversized Ghost Outlined Watermark "PROCESS" */}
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
            PROCESS
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Flush L-Bracket + HOW I WORK + Hairline */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '0.85rem',
              }}
            >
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
                    height: 'clamp(105px, 13vh, 145px)',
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
                HOW I WORK
              </span>

              <span
                style={{
                  height: '1px',
                  width: 'clamp(100px, 12vw, 180px)',
                  background: 'rgba(9,9,11,0.42)',
                  display: 'block',
                }}
              />
            </motion.div>

            {/* THE PROCESS. Headline */}
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: INTER,
                fontWeight: 900,
                fontSize: 'clamp(2.5rem, 4.35vw, 3.85rem)',
                lineHeight: 0.92,
                letterSpacing: '-0.035em',
                textTransform: 'uppercase',
                margin: 0,
                marginBottom: '0.95rem',
              }}
            >
              <span style={{ display: 'block', color: INK }}>THE</span>
              <span style={{ display: 'block', color: '#58585F' }}>
                PROCESS<span style={{ color: INK }}>.</span>
              </span>
            </motion.h2>

            {/* Subtitle with left vertical bar */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                alignItems: 'stretch',
                gap: '0.85rem',
                maxWidth: '510px',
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
                Every project follows a structured framework — from understanding your vision to complete delivery and ongoing support.
              </p>
            </motion.div>
          </div>
        </div>

        {/* ══════════ 5-STEP HORIZONTAL INTERACTIVE CARDS (Desktop lg+) ══════════ */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-5 items-stretch" style={{ gap: '0.35rem' }}>
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeIdx === idx;
              return (
                <motion.div
                  key={step.num}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.18 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                  aria-pressed={isActive}
                  style={{
                    position: 'relative',
                    cursor: 'pointer',
                    padding: 'clamp(1.35rem, 2.6vh, 2rem) clamp(1.1rem, 1.5vw, 1.5rem)',
                    minHeight: 'clamp(225px, 28vh, 265px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    zIndex: isActive ? 3 : 1,
                    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                    transform: isActive ? 'translateY(-6px) scale(1.03)' : 'translateY(0) scale(1)',
                  }}
                >
                  {/* Slanted Dark Spotlight Card Background when active */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: '0 -4px',
                      background: isActive
                        ? 'linear-gradient(155deg, #18181B 0%, #09090B 65%, #1E1E22 100%)'
                        : 'transparent',
                      transform: isActive ? 'skewX(-10deg)' : 'skewX(0deg)',
                      borderRadius: '4px',
                      boxShadow: isActive
                        ? '0 24px 48px rgba(9,9,11,0.28), inset 0 1px 0 rgba(255,255,255,0.12)'
                        : 'none',
                      borderRight: !isActive && idx < PROCESS_STEPS.length - 1 && activeIdx !== idx + 1
                        ? '1px solid rgba(9,9,11,0.08)'
                        : 'none',
                      transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                      zIndex: 0,
                    }}
                  />

                  {/* Card Content */}
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div
                      style={{
                        fontFamily: INTER,
                        fontWeight: 900,
                        fontSize: 'clamp(3.25rem, 4.8vw, 4.75rem)',
                        lineHeight: 0.9,
                        letterSpacing: '-0.04em',
                        color: isActive ? 'rgba(255,255,255,0.16)' : 'rgba(9,9,11,0.08)',
                        marginBottom: '0.65rem',
                        userSelect: 'none',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {step.num}
                    </div>

                    <h3
                      style={{
                        fontFamily: INTER,
                        fontWeight: 800,
                        fontSize: 'clamp(0.78rem, 0.92vw, 0.92rem)',
                        letterSpacing: '0.03em',
                        textTransform: 'uppercase',
                        color: isActive ? '#FFFFFF' : INK,
                        margin: 0,
                        marginBottom: '0.55rem',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {step.title}
                    </h3>

                    <p
                      style={{
                        fontFamily: INTER,
                        fontSize: 'clamp(0.72rem, 0.8vw, 0.8rem)',
                        lineHeight: 1.55,
                        color: isActive ? 'rgba(255,255,255,0.72)' : MUTED,
                        margin: 0,
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ─── Connected Bottom Icon Timeline ─── */}
          <div
            style={{
              position: 'relative',
              marginTop: 'clamp(1.35rem, 2.6vh, 2rem)',
            }}
          >
            {/* Horizontal connecting hairline */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '50%',
                left: '10%',
                right: '10%',
                height: '1px',
                background: 'rgba(9,9,11,0.14)',
                transform: 'translateY(-50%)',
                zIndex: 0,
              }}
            />

            <div className="grid grid-cols-5 items-center" style={{ position: 'relative', zIndex: 1 }}>
              {PROCESS_STEPS.map((step, idx) => {
                const { Icon } = step;
                const isActive = activeIdx === idx;
                return (
                  <div key={step.num} style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      aria-label={`Step ${step.num}: ${step.title}`}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '9999px',
                        border: `1px solid ${isActive ? INK : 'rgba(9,9,11,0.16)'}`,
                        background: isActive ? INK : '#FFFFFF',
                        color: isActive ? '#FFFFFF' : INK,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: isActive
                          ? '0 8px 20px rgba(9,9,11,0.22)'
                          : '0 2px 8px rgba(0,0,0,0.04)',
                        transform: isActive ? 'scale(1.12)' : 'scale(1)',
                        transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <Icon style={{ width: 17, height: 17, strokeWidth: 1.85 }} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ══════════ MOBILE & TABLET (<lg) STACK ══════════ */}
        <div className="lg:hidden flex flex-col gap-3">
          {PROCESS_STEPS.map((step, idx) => {
            const { Icon } = step;
            const isActive = activeIdx === idx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1rem 1.1rem',
                  borderRadius: '12px',
                  border: `1px solid ${isActive ? INK : 'rgba(9,9,11,0.1)'}`,
                  background: isActive ? INK : 'rgba(255,255,255,0.82)',
                  color: isActive ? '#FFFFFF' : INK,
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '9999px',
                    background: isActive ? 'rgba(255,255,255,0.14)' : '#FFFFFF',
                    border: `1px solid ${isActive ? 'rgba(255,255,255,0.22)' : 'rgba(9,9,11,0.14)'}`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon style={{ width: 15, height: 15 }} />
                </span>
                <div>
                  <div style={{ fontFamily: INTER, fontSize: '0.68rem', fontWeight: 700, opacity: 0.65, letterSpacing: '0.1em' }}>
                    {step.num} — {step.title}
                  </div>
                  <p style={{ fontFamily: INTER, fontSize: '0.82rem', lineHeight: 1.5, margin: '0.25rem 0 0', opacity: isActive ? 0.85 : 0.78 }}>
                    {step.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
