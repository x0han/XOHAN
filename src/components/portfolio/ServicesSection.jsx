import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Monitor, Code, Box, Bot, Users,
  ArrowRight, ArrowUpRight, CheckCircle2,
} from 'lucide-react';

const INTER = "'Inter', sans-serif";
const PODIUM = "'FSP DEMO - PODIUM Sharp 4.11','Space Grotesk',sans-serif";
const INK = '#09090B';
const MUTED = '#52525B';

const SERVICES_LIST = [
  {
    num: '01',
    Icon: Monitor,
    title: 'UI/UX DESIGN',
    desc: 'Clear, considered interfaces for websites and applications.',
    deliverables: ['Landing Page Design', 'Dashboard & Admin UI', 'Web Interface Design', 'Figma Component Library', 'Design System & Tokens'],
    support: '7 days post-delivery',
  },
  {
    num: '02',
    Icon: Code,
    title: 'WEB DEVELOPMENT',
    desc: 'Responsive websites and web experiences built to perform.',
    deliverables: ['React & Modern Frontend', 'Responsive Layouts', 'Smooth Motion & Micro-UI', 'Performance Optimization', 'Clean Maintainable Code'],
    support: '7 days post-delivery',
  },
  {
    num: '03',
    Icon: Box,
    title: 'APPLICATION DEVELOPMENT',
    desc: 'Custom web applications and digital products.',
    deliverables: ['Full-Stack Web Apps', 'Interactive Dashboards', 'API & Auth Integrations', 'Scalable Architecture', 'Deployment Ready'],
    support: '7 days post-delivery',
  },
  {
    num: '04',
    Icon: Bot,
    title: 'DISCORD BOT DEVELOPMENT',
    desc: 'Custom bots, automation, and tailored community tools.',
    deliverables: ['Custom Slash Commands', 'Automated Workflows', 'Carl-bot / MEE6 / Dyno Setup', 'Role Trigger Automation', 'Logging & Moderation Tools'],
    support: '3 days post-delivery',
  },
  {
    num: '05',
    Icon: Users,
    title: 'DISCORD COMMUNITY SOLUTIONS',
    desc: 'Server setup, structure, and ongoing community systems.',
    deliverables: ['Channel & Category Architecture', 'Role Hierarchy & Permissions', 'Verification & Onboarding Flow', 'Custom Embeds & Branding', 'Ongoing Management Systems'],
    support: 'Ongoing / 3–5 days post-delivery',
  },
];

/**
 * Full-screen interactive Services section matching the clean light architectural design,
 * flush L-bracket SERVICES eyebrow, oversized ghost outlined watermark, and 5 interactive service bars.
 */
export default function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [openIdx, setOpenIdx] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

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
      id="services"
      ref={sectionRef}
      className="kinetic-section"
      aria-label="Services"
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
            width: '11%',
            height: '180%',
            background: 'rgba(9,9,11,0.025)',
            transform: 'rotate(34deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '-30%',
            right: '23%',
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
            right: '35%',
            width: '3%',
            height: '180%',
            background: 'rgba(9,9,11,0.015)',
            transform: 'rotate(34deg)',
          }}
        />
      </div>

      {/* ─── Main Content Container (centered vertically, 1280px grid) ─── */}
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
            marginBottom: 'clamp(1.35rem, 2.5vh, 2rem)',
          }}
        >
          {/* Oversized Ghost Outlined Watermark "SERVICES" behind headline */}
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
            SERVICES
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Flush L-Bracket (hanging left) + SERVICES + Hairline */}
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
                SERVICES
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

            {/* WHAT I DO. Headline */}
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
              <span style={{ display: 'block', color: INK }}>WHAT I</span>
              <span style={{ display: 'block', color: '#58585F' }}>
                DO<span style={{ color: INK }}>.</span>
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
                Designing and building digital experiences — from interfaces and applications to communities and custom tools.
              </p>
            </motion.div>
          </div>
        </div>

        {/* ══════════ 5 INTERACTIVE SERVICE BARS ══════════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.6rem, 1.1vh, 0.85rem)' }}>
          {SERVICES_LIST.map((svc, idx) => {
            const { Icon } = svc;
            const isOpen = openIdx === idx;
            const isHovered = hoveredIdx === idx;
            const active = isOpen || isHovered;

            return (
              <motion.div
                key={svc.num}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.18 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  borderRadius: '14px',
                  background: isOpen
                    ? '#FFFFFF'
                    : isHovered
                      ? 'rgba(255,255,255,0.95)'
                      : 'rgba(255,255,255,0.8)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: `1px solid ${active ? 'rgba(9,9,11,0.28)' : 'rgba(9,9,11,0.08)'}`,
                  boxShadow: active
                    ? '0 14px 32px rgba(9,9,11,0.07)'
                    : '0 3px 14px rgba(0,0,0,0.025)',
                  transform: isHovered && !isOpen ? 'translateX(4px)' : 'translateX(0)',
                  transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                  overflow: 'hidden',
                }}
              >
                {/* Row Header */}
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: 'clamp(0.85rem, 1.55vh, 1.15rem) clamp(1.1rem, 1.8vw, 1.65rem)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div className="flex items-center flex-1 min-w-0 gap-3 md:gap-5">
                    {/* Icon */}
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '28px',
                        height: '28px',
                        color: INK,
                        flexShrink: 0,
                      }}
                    >
                      <Icon style={{ width: 20, height: 20, strokeWidth: 1.85 }} />
                    </span>

                    {/* Divider */}
                    <span className="hidden sm:block" style={{ width: '1px', height: '22px', background: 'rgba(9,9,11,0.1)', flexShrink: 0 }} />

                    {/* Number */}
                    <span
                      style={{
                        fontFamily: INTER,
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: active ? INK : '#71717A',
                        letterSpacing: '0.06em',
                        flexShrink: 0,
                        minWidth: '22px',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {svc.num}
                    </span>

                    {/* Service Title */}
                    <span
                      className="flex-1 lg:flex-none lg:w-[clamp(195px,23vw,285px)]"
                      style={{
                        fontFamily: INTER,
                        fontSize: 'clamp(0.78rem, 0.95vw, 0.95rem)',
                        fontWeight: 800,
                        color: INK,
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        minWidth: 0,
                      }}
                    >
                      {svc.title}
                    </span>

                    {/* Divider */}
                    <span className="hidden lg:block" style={{ width: '1px', height: '22px', background: 'rgba(9,9,11,0.1)', flexShrink: 0 }} />

                    {/* 1-line Description */}
                    <span
                      className="hidden lg:block truncate"
                      style={{
                        fontFamily: INTER,
                        fontSize: 'clamp(0.78rem, 0.88vw, 0.88rem)',
                        color: MUTED,
                        fontWeight: 400,
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      {svc.desc}
                    </span>
                  </div>

                  {/* Right Circular Arrow Button */}
                  <span
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '9999px',
                      border: `1px solid ${active ? INK : 'rgba(9,9,11,0.14)'}`,
                      background: active ? INK : '#FFFFFF',
                      color: active ? '#FFFFFF' : INK,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(90deg)' : isHovered ? 'translateX(2px)' : 'none',
                      transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <ArrowRight style={{ width: 14, height: 14 }} />
                  </span>
                </button>

                {/* Expandable Deliverables & Quote Panel */}
                <div
                  style={{
                    maxHeight: isOpen ? '560px' : '0px',
                    overflow: 'hidden',
                    transition: 'max-height 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div
                    style={{
                      padding: '0.85rem clamp(1rem, 1.8vw, 1.5rem) 1.15rem',
                      borderTop: '1px solid rgba(9,9,11,0.08)',
                    }}
                  >
                    <p className="lg:hidden" style={{ fontFamily: INTER, fontSize: '0.84rem', color: MUTED, marginBottom: '0.75rem' }}>
                      {svc.desc}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-3">
                      {svc.deliverables.map((d) => (
                        <div key={d} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <CheckCircle2 style={{ width: 12, height: 12, color: INK, flexShrink: 0 }} />
                          <span style={{ fontFamily: INTER, fontSize: '0.76rem', color: '#3F3F46' }}>{d}</span>
                        </div>
                      ))}
                    </div>
                    <div
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      style={{
                        paddingTop: '0.85rem',
                        borderTop: '1px solid rgba(9,9,11,0.08)',
                      }}
                    >
                      <span style={{ fontFamily: INTER, fontSize: '0.66rem', color: '#71717A', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
                        Support: {svc.support}
                      </span>
                      <a
                        href="https://www.fiverr.com/rifat_designer9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-fit shrink-0"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontFamily: INTER,
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          whiteSpace: 'nowrap',
                          color: '#FFFFFF',
                          background: INK,
                          padding: '0.52rem 1.15rem',
                          borderRadius: '9999px',
                          textDecoration: 'none',
                        }}
                      >
                        Get quote <ArrowUpRight style={{ width: 12, height: 12, flexShrink: 0 }} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
