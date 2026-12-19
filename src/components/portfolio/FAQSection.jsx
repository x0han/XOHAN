import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Layers, Clock, Code, Bot, Users, Briefcase,
  ChevronDown, MessageCircle, ArrowRight,
} from 'lucide-react';
import { getFaqs, subscribeStore } from '@/lib/portfolioStore';

const INTER = "'Inter', sans-serif";
const PODIUM = "'FSP DEMO - PODIUM Sharp 4.11','Space Grotesk',sans-serif";
const INK = '#09090B';
const MUTED = '#52525B';

const ICON_MAP = {
  Layers,
  Clock,
  Code,
  Bot,
  Users,
  Briefcase,
};

const FAQ_ITEMS = [
  {
    id: 'services',
    Icon: Layers,
    q: 'What services do you offer?',
    a: 'I provide UI/UX design, website design and development, and application design for desktop, iOS, and Android platforms — alongside Discord server setup, community management systems, custom Discord bots, and automation workflows.',
  },
  {
    id: 'timeline',
    Icon: Clock,
    q: 'How long does a project typically take?',
    a: 'Timelines depend on scope: a standard Discord server setup or UI/UX landing page usually takes 3–5 business days, while full websites, multi-platform app designs, or custom bot automation systems take 1–2+ weeks. Exact schedules are always confirmed upfront.',
  },
  {
    id: 'platforms',
    Icon: Code,
    q: 'What platforms do you design and build for?',
    a: 'I design and build responsive websites and web applications, plus UI/UX systems for desktop, iOS, and Android platforms. Every project focuses on clarity, usability, and functional quality.',
  },
  {
    id: 'bots',
    Icon: Bot,
    q: 'Do you build custom Discord bots and automation?',
    a: "Yes. Beyond configuring established tools like Carl-bot, MEE6, Dyno, and Ticket Tool, I build custom Discord bots, slash commands, integrations, and automated workflows tailored to your server's exact needs.",
  },
  {
    id: 'communities',
    Icon: Users,
    q: 'Do you work with new communities or existing ones?',
    a: 'Both. I can build a Discord server and community management system from scratch, or audit, restructure, and upgrade an existing server with better organization, automation, and security.',
  },
  {
    id: 'process',
    Icon: Briefcase,
    q: 'How does your process work from start to finish?',
    a: 'Every project follows a structured workflow: understanding your vision and goals, planning the structure and technical direction, designing and developing the solution, configuring integrations and testing everything, and delivering with full guidance and support.',
  },
];

/**
 * Full-screen interactive FAQ section (#faq) matching the clean two-column reference layout:
 * - Left: L-bracket FAQ eyebrow + watermark, Frequently Asked Questions headline, subtitle, and "Still have questions?" glass CTA card
 * - Right: 6 interactive frosted-glass accordion bars with icon tiles, vertical dividers, and chevron toggles
 */
export default function FAQSection({ onNavigate }) {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [openIdx, setOpenIdx] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [faqItems, setFaqItems] = useState(() => getFaqs());

  useEffect(() => subscribeStore(() => setFaqItems(getFaqs())), []);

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

  const handleGetInTouch = () => {
    if (onNavigate) {
      onNavigate('#contact');
    } else {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="kinetic-section"
      aria-label="Frequently Asked Questions"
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

      {/* ─── Main Content Container (1280px grid) ─── */}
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
        <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_1.18fr] gap-8 lg:gap-12 items-center">
          {/* ══════════ LEFT COLUMN ══════════ */}
          <div style={{ position: 'relative' }}>
            {/* Oversized Ghost Outlined Watermark "FAQ" */}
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
              FAQ
            </div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Flush L-Bracket + FAQ + Hairline */}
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
                  FAQ
                </span>

                <span
                  style={{
                    height: '1px',
                    width: 'clamp(90px, 11vw, 165px)',
                    background: 'rgba(9,9,11,0.42)',
                    display: 'block',
                  }}
                />
              </motion.div>

              {/* FREQUENTLY ASKED QUESTIONS. Headline — scales cleanly on 320px+ mobile & exact on md+ */}
              <motion.h2
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(1.85rem,8.4vw,2.5rem)] md:text-[clamp(2.5rem,4.35vw,3.85rem)]"
                style={{
                  fontFamily: INTER,
                  fontWeight: 900,
                  lineHeight: 0.92,
                  letterSpacing: '-0.035em',
                  textTransform: 'uppercase',
                  margin: 0,
                  marginBottom: '1rem',
                }}
              >
                <span style={{ display: 'block', color: INK }}>FREQUENTLY ASKED</span>
                <span style={{ display: 'block', color: '#58585F' }}>
                  QUESTIONS<span style={{ color: INK }}>.</span>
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
                  maxWidth: '460px',
                  marginBottom: 'clamp(1.5rem, 3vh, 2.25rem)',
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
                  Find quick answers to the most common questions about my services, platforms, and process.
                </p>
              </motion.div>

              {/* "Still have questions?" Frosted Glass Card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.15rem',
                  padding: '1.25rem 1.45rem',
                  maxWidth: '450px',
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.82)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  border: '1px solid rgba(9,9,11,0.08)',
                  boxShadow: '0 10px 28px rgba(9,9,11,0.04)',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    background: '#F4F4F6',
                    border: '1px solid rgba(9,9,11,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MessageCircle style={{ width: 24, height: 24, color: INK, strokeWidth: 1.85 }} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: INTER,
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      color: INK,
                      lineHeight: 1.25,
                      marginBottom: '0.2rem',
                    }}
                  >
                    Still have questions?
                  </div>
                  <div
                    style={{
                      fontFamily: INTER,
                      fontSize: '0.76rem',
                      color: MUTED,
                      marginBottom: '0.75rem',
                    }}
                  >
                    Feel free to get in touch with me.
                  </div>
                  <button
                    type="button"
                    onClick={handleGetInTouch}
                    onMouseEnter={() => setCtaHovered(true)}
                    onMouseLeave={() => setCtaHovered(false)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.5rem 1.1rem',
                      borderRadius: '9999px',
                      background: ctaHovered ? '#27272A' : INK,
                      color: '#FFFFFF',
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: INTER,
                      fontSize: '0.74rem',
                      fontWeight: 500,
                      boxShadow: ctaHovered ? '0 8px 18px rgba(9,9,11,0.22)' : '0 4px 12px rgba(9,9,11,0.12)',
                      transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <span>Get in touch</span>
                    <ArrowRight
                      style={{
                        width: 13,
                        height: 13,
                        transform: ctaHovered ? 'translateX(3px)' : 'translateX(0)',
                        transition: 'transform 0.25s ease',
                      }}
                    />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ══════════ RIGHT COLUMN — INTERACTIVE FAQ BARS ══════════ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.6rem, 1.1vh, 0.85rem)' }}>
            {faqItems.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName] || Layers;
              const isOpen = openIdx === idx;
              const isHovered = hoveredIdx === idx;
              const active = isOpen || isHovered;

              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.14 + idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    borderRadius: '14px',
                    background: isOpen
                      ? '#FFFFFF'
                      : isHovered
                        ? 'rgba(255,255,255,0.95)'
                        : 'rgba(255,255,255,0.82)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: `1px solid ${active ? 'rgba(9,9,11,0.26)' : 'rgba(9,9,11,0.08)'}`,
                    boxShadow: active
                      ? '0 12px 28px rgba(9,9,11,0.06)'
                      : '0 3px 12px rgba(0,0,0,0.025)',
                    transform: isHovered && !isOpen ? 'translateX(3px)' : 'translateX(0)',
                    transition: 'all 0.26s cubic-bezier(0.22, 1, 0.36, 1)',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.85rem',
                      padding: 'clamp(0.82rem, 1.45vh, 1.08rem) clamp(1rem, 1.6vw, 1.4rem)',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flex: 1, minWidth: 0 }}>
                      {/* Left Icon Tile */}
                      <span
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '10px',
                          background: isOpen ? INK : '#F4F4F6',
                          color: isOpen ? '#FFFFFF' : INK,
                          border: `1px solid ${isOpen ? INK : 'rgba(9,9,11,0.06)'}`,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          transition: 'all 0.25s ease',
                        }}
                      >
                        <Icon style={{ width: 17, height: 17, strokeWidth: 1.85 }} />
                      </span>

                      {/* Subtle Vertical Divider */}
                      <span
                        className="hidden sm:block"
                        style={{ width: '1px', height: '22px', background: 'rgba(9,9,11,0.1)', flexShrink: 0 }}
                      />

                      {/* Question */}
                      <span
                        style={{
                          fontFamily: INTER,
                          fontSize: 'clamp(0.84rem, 0.96vw, 0.96rem)',
                          fontWeight: 500,
                          color: active ? INK : '#27272A',
                          lineHeight: 1.35,
                          transition: 'color 0.2s ease',
                        }}
                      >
                        {item.q}
                      </span>
                    </div>

                    {/* Right Circular Chevron Button */}
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '9999px',
                        border: `1px solid ${active ? INK : 'rgba(9,9,11,0.12)'}`,
                        background: isOpen ? INK : '#FFFFFF',
                        color: isOpen ? '#FFFFFF' : INK,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <ChevronDown style={{ width: 14, height: 14 }} />
                    </span>
                  </button>

                  {/* Smooth Expandable Answer */}
                  <div
                    style={{
                      maxHeight: isOpen ? '420px' : '0px',
                      overflow: 'hidden',
                      transition: 'max-height 0.44s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <div
                      style={{
                        padding: '0.75rem clamp(0.95rem, 1.6vw, 1.35rem) 1.05rem',
                        borderTop: '1px solid rgba(9,9,11,0.08)',
                      }}
                    >
                      <p
                        style={{
                          fontFamily: INTER,
                          fontSize: '0.86rem',
                          lineHeight: 1.68,
                          color: MUTED,
                          margin: 0,
                        }}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
