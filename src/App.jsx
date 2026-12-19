import { useState, useRef, useEffect } from 'react';
import AboutSection from './components/portfolio/AboutSection';
import ServicesSection from './components/portfolio/ServicesSection';
import ProcessSection from './components/portfolio/ProcessSection';
import FAQSection from './components/portfolio/FAQSection';
import VisitorTicketChat from './components/portfolio/VisitorTicketChat';
import AdminPanel from './components/admin/AdminPanel';
import {
  getProjects,
  getTestimonials,
  createTicket,
  getCurrentTabTicketId,
  subscribeStore,
} from './lib/portfolioStore';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight, ArrowRight, ArrowDown, Award, Crown, X,
  Users, Layers, Bot, Zap, Palette,
  CheckCircle2, Star, ChevronLeft, ChevronRight,
  Copy, Check, Send, Plus, Minus,
  Eye, Target, Pen, Code, Rocket,
  Briefcase, Calendar, MapPin,
} from 'lucide-react';

/* ══════════════════════ DESIGN TOKENS ══════════════════════════════════════ */
const CR    = '#71717A';
const CR50  = 'rgba(113,113,122,0.65)';
const CR20  = 'rgba(9,9,11,0.14)';
const CR10  = 'rgba(9,9,11,0.07)';
const CR06  = 'rgba(9,9,11,0.04)';
const INK   = '#09090B';
const MUTED = '#52525B';
const LINE  = '#E4E4E7';
const BRAND = 'XOHAN';
// Each nav item: { label shown to user, id of the target section }
const NAV_LINKS = [
  { label: 'About',    id: 'about'     },
  { label: 'Services', id: 'services'  },
  { label: 'Work',     id: 'portfolio' },
  { label: 'Contact',  id: 'contact'   },
];
const PODIUM    = "'FSP DEMO - PODIUM Sharp 4.11','Space Grotesk',sans-serif";
const INTER     = "'Inter',sans-serif";
const go = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

/* ══════════════════════ GLOBAL INTERACTION HELPERS ══════════════════════════ */
// 3-D tilt — applied directly on the element receiving mouse events
const tilt = (e) => {
  const el = e.currentTarget;
  const r  = el.getBoundingClientRect();
  const x  = (e.clientX - r.left) / r.width  - 0.5;
  const y  = (e.clientY - r.top)  / r.height - 0.5;
  el.style.transition = 'transform 0.08s ease';
  el.style.transform  = `perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale3d(1.025,1.025,1.025)`;
};
const tiltReset = (e) => {
  e.currentTarget.style.transition = 'transform 0.65s cubic-bezier(0.23,1,0.32,1)';
  e.currentTarget.style.transform  = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
};

// Magnetic — translate button toward cursor
const mag = (e) => {
  const el = e.currentTarget;
  const r  = el.getBoundingClientRect();
  const x  = (e.clientX - r.left - r.width  / 2) * 0.28;
  const y  = (e.clientY - r.top  - r.height / 2) * 0.28;
  el.style.transition = 'transform 0.15s ease';
  el.style.transform  = `translate(${x}px,${y}px)`;
};
const magReset = (e) => {
  e.currentTarget.style.transition = 'transform 0.5s cubic-bezier(0.23,1,0.32,1)';
  e.currentTarget.style.transform  = 'translate(0,0)';
};

/* ══════════════════════ useInView ══════════════════════════════════════════ */
function useInView(thr = 0.1) {
  const ref = useRef(null);
  const [v, setV] = useState(false);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: thr }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [thr]);
  return [ref, v];
}

/* ══════════════════════ REVEAL ══════════════════════════════════════════════ */
function Reveal({ children, d = 0, y = 30, className = '' }) {
  const [ref, v] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: v ? 1 : 0,
      transform: v ? 'translateY(0)' : `translateY(${y}px)`,
      transition: `opacity .9s cubic-bezier(.16,1,.3,1) ${d}s, transform .9s cubic-bezier(.16,1,.3,1) ${d}s`,
    }}>
      {children}
    </div>
  );
}

/* ══════════════════════ SECTION HEADER ══════════════════════════════════════ */
function SH({ eyebrow, title, bg, sub, center, dark = false }) {
  const [ref, v] = useInView(.07);
  const ta = center ? 'center' : 'left';
  return (
    <div ref={ref} style={{ position:'relative', marginBottom:'clamp(1.75rem,3.5vh,3rem)', overflow:'visible', textAlign:ta }}>
      {/* Ghost outlined background text */}
      <div aria-hidden style={{
        position:'absolute', top:'-0.9rem',
        left: center ? '50%' : '-0.35rem',
        transform: center ? 'translateX(-50%)' : 'none',
        fontFamily:PODIUM,
        fontSize:'clamp(4.25rem,11.5vw,8.75rem)',
        color:'transparent',
        WebkitTextStroke: dark ? '1.5px rgba(255,255,255,0.08)' : '1.5px rgba(9,9,11,0.06)',
        textTransform:'uppercase', lineHeight:.92,
        userSelect:'none', pointerEvents:'none',
        whiteSpace:'nowrap', zIndex:0,
        opacity: v ? 1 : 0,
        transition:'opacity 1.2s ease .15s',
      }}>{bg}</div>

      <div style={{ position:'relative', zIndex:1 }}>
        {eyebrow && (
          <div style={{
            display:'inline-flex', alignItems:'center', gap:'.75rem',
            marginBottom:'1.1rem',
            opacity: v ? 1 : 0, transform: v ? 'none' : 'translateY(14px)',
            transition:'all .7s ease .08s',
          }}>
            <span style={{ fontFamily:INTER, fontSize:'.72rem', fontWeight:600, color: dark ? '#A1A1AA' : MUTED, letterSpacing:'.24em', textTransform:'uppercase' }}>
              {eyebrow}
            </span>
            <span style={{ display:'inline-block', width:36, height:1, background: dark ? 'rgba(255,255,255,0.28)' : '#A1A1AA' }} />
          </div>
        )}
        <h2 style={{
          fontFamily:PODIUM,
          fontWeight:800,
          fontSize:'clamp(2.5rem,4.35vw,3.85rem)',
          color: dark ? '#FFFFFF' : INK, textTransform:'uppercase',
          lineHeight:.92, letterSpacing:'-.02em',
          marginBottom: sub ? '1.05rem' : 0,
          opacity: v ? 1 : 0, transform: v ? 'none' : 'translateY(24px)',
          transition:'all .9s cubic-bezier(.16,1,.3,1) .2s',
        }}>{title}</h2>
        {sub && (
          <p style={{
            fontFamily:INTER,
            fontSize:'clamp(.86rem,.98vw,.98rem)',
            color: dark ? 'rgba(255,255,255,0.52)' : MUTED,
            maxWidth:500, lineHeight:1.6,
            margin: center ? '0 auto' : 0,
            opacity: v ? 1 : 0, transform: v ? 'none' : 'translateY(16px)',
            transition:'all .9s cubic-bezier(.16,1,.3,1) .35s',
          }}>{sub}</p>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════ SECTION WRAPPER ════════════════════════════════════ */
function SW({ children, id, bg = '#F4F4F6', diag = false, topSlot = null, bottomSlot = null, style: s = {} }) {
  return (
    <section id={id}
      className="kinetic-section"
      style={{ background:bg, position:'relative', ...s }}>
      {topSlot}
      {diag && (
        <div aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden', zIndex:0 }}>
          <div style={{ position:'absolute', top:'-30%', right:'12%', width:'11%', height:'180%', background:'rgba(9,9,11,0.025)', transform:'rotate(34deg)' }} />
          <div style={{ position:'absolute', top:'-30%', right:'24%', width:'5%', height:'180%', background:'rgba(255,255,255,0.5)', transform:'rotate(34deg)' }} />
        </div>
      )}
      <div style={{ maxWidth:1280, width:'100%', margin:'0 auto', padding:'clamp(1.25rem,2.8vh,2.5rem) clamp(1.5rem,5vw,4rem)', position:'relative', zIndex:1 }}>
        {children}
      </div>
      {bottomSlot}
    </section>
  );
}

/* ══════════════════════ MARQUEE ═════════════════════════════════════════════ */
const MQ = ['Discord Server Design','Community Management','Bot Configuration','UI/UX Design','Bot Automation','Server Architecture','Community Strategy','Dashboard Design'];
function MarqueeBand() {
  return (
    <div style={{ overflow:'hidden', padding:'1.15rem 0', borderTop:'1px solid rgba(255,255,255,0.08)', borderBottom:'1px solid rgba(255,255,255,0.08)', background:'#09090B' }}>
      <div className="marquee-track">
        {[...MQ,...MQ].map((t,i) => (
          <span key={i} style={{
            display:'inline-flex', alignItems:'center', gap:'1.5rem',
            padding:'0 1.5rem', fontFamily:INTER, fontSize:'.64rem',
            letterSpacing:'.28em', textTransform:'uppercase', whiteSpace:'nowrap',
            color: i%2===0 ? 'rgba(255,255,255,0.88)' : '#71717A',
            fontWeight: i%2===0 ? 600 : 400,
          }}>
            {t}
            <span style={{ width:4, height:4, borderRadius:'50%', background:'rgba(255,255,255,0.28)', display:'inline-block' }} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════ COUNTER ═════════════════════════════════════════════ */
function Ctr({ to, sfx = '' }) {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setDone(true); }, { threshold:.2 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!done) return;
    let c = 0; const inc = to/60;
    const t = setInterval(() => { c = Math.min(c+inc,to); setV(Math.floor(c)); if (c>=to) clearInterval(t); }, 30);
    return () => clearInterval(t);
  }, [done, to]);
  return <span ref={ref}>{v}{sfx}</span>;
}

/* ══════════════════════ ABOUT ═══════════════════════════════════════════════ */
const A_STATS = [
  { to:250, sfx:'+', l:'Servers Built' },
  { to:95,  sfx:'%', l:'Client Retention' },
  { to:5,   sfx:'+', l:'Years of Excellence' },
  { to:100, sfx:'%', l:'Passion-Driven' },
];

function About() {
  return (
    <SW id="about" bg="#F2F2F4" diag topSlot={<MarqueeBand />} style={{ justifyContent:'space-between' }}>
      <SH eyebrow="About XOHAN" bg="ABOUT"
        title={<>Community<br /><span style={{ color:'#71717A' }}>architect.</span></>}
        sub="Building premium Discord communities and digital interfaces — structured, intentional, and built to scale."
      />

      {/* Stat tiles — light architectural cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))', gap:'1rem', marginBottom:'clamp(1.75rem,3vh,2.75rem)' }}>
        {A_STATS.map((s,i) => (
          <Reveal key={s.l} d={i*.08}>
            <div
              onMouseEnter={e => { e.currentTarget.style.background='#FFFFFF'; e.currentTarget.style.borderColor='#09090B'; e.currentTarget.style.transform='translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.78)'; e.currentTarget.style.borderColor=LINE; e.currentTarget.style.transform='translateY(0)'; }}
              style={{
                padding:'clamp(1.35rem,2.4vh,1.85rem) 1.5rem',
                background:'rgba(255,255,255,0.78)',
                backdropFilter:'blur(12px)',
                border:`1px solid ${LINE}`,
                borderRadius:'16px',
                position:'relative',
                overflow:'hidden',
                transition:'all .3s cubic-bezier(.23,1,.32,1)',
                boxShadow:'0 6px 24px rgba(0,0,0,0.03)',
              }}>
              <div style={{ position:'absolute', top:0, left:0, width:42, height:2.5, background:INK }} />
              <div style={{ fontFamily:INTER, fontWeight:800, color:INK, fontSize:'clamp(2.1rem,4vw,3rem)', letterSpacing:'-.03em', lineHeight:1 }}>
                <Ctr to={s.to} sfx={s.sfx} />
              </div>
              <div style={{ fontFamily:INTER, fontSize:'.68rem', color:MUTED, letterSpacing:'.16em', textTransform:'uppercase', marginTop:'.65rem', fontWeight:600 }}>{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Bio + tags */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'3.5rem', alignItems:'start' }}>
        <Reveal d={.1}>
          <p style={{ fontFamily:INTER, color:'#27272A', lineHeight:1.85, fontSize:'1.02rem', marginBottom:'1.25rem' }}>
            I'm <strong style={{ color:INK }}>Rowson Khan</strong>, a Discord server designer and UI/UX specialist operating as{' '}
            <strong style={{ color:INK, borderBottom:'1.5px solid #09090B', paddingBottom:'1px' }}>XOHAN</strong>. I design and build premium Discord communities and digital interfaces — focusing on clarity, architecture, and experiences that feel effortless for both members and administrators.
          </p>
          <p style={{ fontFamily:INTER, color:MUTED, lineHeight:1.85, fontSize:'.92rem', marginBottom:'2rem' }}>
            From competitive gaming hubs to crypto communities, every server I build starts from a deep understanding of the people it serves — then gets structured to scale with them.
          </p>
          {/* Floating availability badge */}
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'.6rem 1.15rem', border:`1px solid ${LINE}`, borderRadius:'9999px', background:'#FFFFFF', boxShadow:'0 4px 18px rgba(0,0,0,0.04)', animation:'float 3s ease-in-out infinite' }}>
            <span className="pulse-dot" style={{ width:7, height:7, borderRadius:'50%', background:'#22C55E', flexShrink:0 }} />
            <span style={{ fontFamily:INTER, fontSize:'.68rem', color:'#27272A', letterSpacing:'.12em', textTransform:'uppercase', fontWeight:600 }}>Available for new projects</span>
          </div>
        </Reveal>
        <Reveal d={.18}>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'.6rem' }}>
            {['Discord Server Design','Bot Configuration','Community Management','UI/UX Design','Bot Automation','Server Architecture','Dashboard Design','Figma Systems','Verification Flows','Onboarding Design'].map(t => (
              <span key={t}
                style={{ fontFamily:INTER, fontSize:'.72rem', fontWeight:500, color:'#3F3F46', background:'#FFFFFF', border:`1px solid ${LINE}`, borderRadius:'9999px', padding:'.48rem 1rem', letterSpacing:'.02em', transition:'all .22s ease', cursor:'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=INK; e.currentTarget.style.color='#FFFFFF'; e.currentTarget.style.background=INK; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=LINE; e.currentTarget.style.color='#3F3F46'; e.currentTarget.style.background='#FFFFFF'; }}>
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </SW>
  );
}

/* ══════════════════════ SKILL NETWORK DATA ═════════════════════════════════ */
const SKILL_NODES = [
  {
    id:'discord-dev', label:'Discord Dev', fullLabel:'Discord Development',
    desc:'Building premium Discord communities from scratch — structured for scale, performance, and seamless member experience.',
    tools:['Carl-bot','Ticket Tool','Dyno','MEE6','Discord API','Sapphire'],
    tags:['Permissions','Verification','Ticket Systems','Auto Roles','Level Systems','Security','Logging'],
    xp:95, projects:['Apex Gaming Hub','Creator Circle','EduStream Academy'],
  },
  {
    id:'server-design', label:'Server Design', fullLabel:'Discord Server Design',
    desc:'Complete visual identity for Discord servers — custom embeds, branding, channel structure, and aesthetic coherence.',
    tools:['Discord Embeds','Canva','Figma','Carl-bot Embeds'],
    tags:['Channel Architecture','Branding','Embeds','Role Icons','Server Banner'],
    xp:92, projects:['Apex Gaming Hub','CryptoVault Community','Nebula Dashboard'],
  },
  {
    id:'bot-config', label:'Bot Config', fullLabel:'Bot Configuration',
    desc:'Full setup and precise configuration of popular bots — tailored workflows, auto-moderation, and leveling systems.',
    tools:['Carl-bot','MEE6','Dyno','Ticket Tool','YAGPDB','Statbot'],
    tags:['Reaction Roles','Auto-Mod','Leveling','Logging','Welcome Messages'],
    xp:90, projects:['Apex Gaming Hub','CryptoVault Community','Creator Circle'],
  },
  {
    id:'bot-automation', label:'Bot Automation', fullLabel:'Bot Automation',
    desc:'Custom automation flows, scheduled triggers, slash commands — making your server run on autopilot.',
    tools:['Discord API','Carl-bot','Zapier','Webhooks','Scheduled Tasks'],
    tags:['Automation Flows','Triggers','Slash Commands','Webhooks','Scheduled Posts'],
    xp:87, projects:['CryptoVault Community','Apex Gaming Hub'],
  },
  {
    id:'uiux', label:'UI/UX Design', fullLabel:'UI/UX Design',
    desc:'Production-ready Figma designs for dashboards, landing pages, and interfaces — with a full design system included.',
    tools:['Figma','FigJam','Framer','Principle','Adobe XD'],
    tags:['Landing Pages','Dashboards','Design Systems','Wireframes','Prototypes'],
    xp:88, projects:['Nebula Dashboard','Apex Gaming Hub'],
  },
  {
    id:'community', label:'Community Mgmt', fullLabel:'Community Management',
    desc:'Full ongoing management of your Discord community — moderation, engagement campaigns, member growth, and health reporting.',
    tools:['Carl-bot','MEE6','Dyno','Statbot','Discord API'],
    tags:['Moderation','Engagement','Member Growth','Conflict Resolution','Health Reports'],
    xp:85, projects:['Creator Circle','Apex Gaming Hub','EduStream Academy'],
  },
  {
    id:'dashboard', label:'Dashboard UI', fullLabel:'Dashboard UI',
    desc:'End-to-end dashboard UI design for SaaS and analytics platforms — delivered as structured Figma files with a full component library.',
    tools:['Figma','FigJam','Adobe XD','Framer','Principle'],
    tags:['Admin UI','Data Viz','Component Library','Figma','Design Tokens'],
    xp:83, projects:['Nebula Dashboard','XOHAN Portfolio'],
  },
  {
    id:'strategy', label:'Strategy', fullLabel:'Strategy',
    desc:'Growth strategy and community architecture planning — roadmaps, engagement funnels, and data-driven retention systems.',
    tools:['Notion','Airtable','Discord Insights','Analytics'],
    tags:['Roadmaps','Engagement Funnels','Retention','Analytics','Growth Planning'],
    xp:80, projects:['Apex Gaming Hub','Creator Circle'],
  },
];

const SN_SIZE = 500;
const SN_CX   = 250;
const SN_CY   = 250;
const SN_R    = 178;
const SN_N    = SKILL_NODES.length;
const snAngle = (i) => (i / SN_N) * 2 * Math.PI - Math.PI / 2;
const snPos   = (i) => ({
  x: SN_CX + SN_R * Math.cos(snAngle(i)),
  y: SN_CY + SN_R * Math.sin(snAngle(i)),
});

/* ══════════════════════ SKILL PANEL ════════════════════════════════════════ */
function SkillPanel({ node }) {
  const [visible,   setVisible]   = useState(false);
  const [displayed, setDisplayed] = useState(null);

  useEffect(() => {
    if (!node) { setVisible(false); return; }
    setVisible(false);
    const t = setTimeout(() => { setDisplayed(node); setVisible(true); }, 130);
    return () => clearTimeout(t);
  }, [node]);

  const d = displayed;

  return (
    <div style={{
      background:'rgba(255,255,255,0.03)',
      border:`1px solid ${d ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.09)'}`,
      borderRadius:'18px',
      padding:'clamp(1.5rem,3vw,2.5rem)',
      minHeight:420,
      position:'relative',
      overflow:'hidden',
      transition:'border-color 0.4s ease',
      backdropFilter:'blur(12px)',
    }}>
      {/* Crisp white top accent bar — slides in when a node is active */}
      <div style={{
        position:'absolute', top:0, left:0,
        width: d ? '100%' : '0%', height: 2,
        background:'linear-gradient(to right,#FFFFFF,rgba(255,255,255,0.2),transparent)',
        transition:'width 0.8s cubic-bezier(.16,1,.3,1) 0.1s',
      }} />

      {!d ? (
        /* ── Empty state ── */
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:380, gap:'1rem', opacity:0.45 }}>
          <div style={{ width:52, height:52, border:'1px solid rgba(255,255,255,0.2)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Target style={{ width:20, height:20, color:'#FFFFFF' }} />
          </div>
          <span style={{ fontFamily:INTER, fontSize:'0.72rem', color:'rgba(255,255,255,0.6)', letterSpacing:'0.18em', textTransform:'uppercase', textAlign:'center' }}>
            Hover or click a node to explore
          </span>
        </div>
      ) : (
        /* ── Skill detail ── */
        <div style={{ opacity:visible?1:0, transform:visible?'translateY(0)':'translateY(14px)', transition:'opacity 0.35s ease, transform 0.35s ease' }}>

          {/* Header */}
          <div style={{ marginBottom:'1.5rem' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:'0.75rem' }}>
              <span style={{ display:'inline-block', width:18, height:1.5, background:'#FFFFFF' }} />
              <span style={{ fontFamily:INTER, fontSize:'0.6rem', color:'#A1A1AA', letterSpacing:'0.26em', textTransform:'uppercase' }}>Skill</span>
            </div>
            <h3 style={{ fontFamily:PODIUM, color:'#fff', fontSize:'clamp(1.3rem,3vw,2rem)', textTransform:'uppercase', letterSpacing:'-0.01em', lineHeight:0.95, marginBottom:'0.75rem' }}>{d.fullLabel}</h3>
            <p style={{ fontFamily:INTER, color:'rgba(255,255,255,0.6)', fontSize:'0.875rem', lineHeight:1.8 }}>{d.desc}</p>
          </div>

          {/* Core skill tags */}
          <div style={{ marginBottom:'1.5rem' }}>
            <div style={{ fontFamily:INTER, fontSize:'0.58rem', color:'#71717A', letterSpacing:'0.18em', textTransform:'uppercase', marginBottom:'0.55rem' }}>Core Skills</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem' }}>
              {d.tags.map(t => (
                <span key={t} style={{ fontFamily:INTER, fontSize:'0.64rem', color:'rgba(255,255,255,0.72)', border:'1px solid rgba(255,255,255,0.14)', borderRadius:'9999px', padding:'0.25rem 0.7rem', letterSpacing:'0.03em' }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div style={{ marginBottom:'1.5rem' }}>
            <div style={{ fontFamily:INTER, fontSize:'0.58rem', color:'#71717A', letterSpacing:'0.18em', textTransform:'uppercase', marginBottom:'0.55rem' }}>Tools</div>
            <div style={{ fontFamily:INTER, fontSize:'0.78rem', color:'#D4D4D8', letterSpacing:'0.04em', lineHeight:1.7 }}>{d.tools.join('  ·  ')}</div>
          </div>

          {/* XP bar */}
          <div style={{ marginBottom:'1.5rem' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.4rem' }}>
              <span style={{ fontFamily:INTER, fontSize:'0.58rem', color:'#71717A', letterSpacing:'0.18em', textTransform:'uppercase' }}>Experience</span>
              <span style={{ fontFamily:INTER, fontSize:'0.72rem', color:'#FFFFFF', fontWeight:700 }}>{d.xp}%</span>
            </div>
            <div style={{ height:2.5, background:'rgba(255,255,255,0.08)', borderRadius:'9999px', position:'relative', overflow:'hidden' }}>
              <div style={{
                position:'absolute', inset:'0 auto 0 0',
                background:'linear-gradient(to right,#FFFFFF,#A1A1AA)',
                width: visible ? `${d.xp}%` : '0%',
                transition:'width 1s cubic-bezier(.16,1,.3,1) 0.2s',
                boxShadow:'0 0 12px rgba(255,255,255,0.5)',
              }} />
            </div>
          </div>

          {/* Featured projects */}
          {d.projects.length > 0 && (
            <div>
              <div style={{ fontFamily:INTER, fontSize:'0.58rem', color:'#71717A', letterSpacing:'0.18em', textTransform:'uppercase', marginBottom:'0.55rem' }}>Featured Projects</div>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.35rem' }}>
                {d.projects.map(p => (
                  <div key={p} style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                    <CheckCircle2 style={{ width:11, height:11, color:'#FFFFFF', flexShrink:0 }} />
                    <span style={{ fontFamily:INTER, fontSize:'0.74rem', color:'rgba(255,255,255,0.56)', letterSpacing:'0.03em' }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════ SKILL NETWORK ══════════════════════════════════════ */
function SkillNetwork({ setActiveId, lockedId, setLockedId }) {
  const containerRef           = useRef(null);
  const [hoverId,  setHoverId] = useState(null);
  const [inView,   setInView]  = useState(false);

  useEffect(() => {
    const el = containerRef.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold:0.15 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  const onLeave     = ()   => { setHoverId(null); if (!lockedId) setActiveId(null); };
  const onNodeEnter = (id) => { setHoverId(id);   if (!lockedId) setActiveId(id); };
  const onNodeLeave = ()   => { setHoverId(null);  if (!lockedId) setActiveId(null); };
  const onNodeClick = (id) => {
    if (lockedId === id) { setLockedId(null); setActiveId(null); }
    else { setLockedId(id); setActiveId(id); }
  };

  const effectiveId = lockedId || hoverId;

  return (
    <div ref={containerRef} onMouseLeave={onLeave}
      style={{ position:'relative', width:'100%', maxWidth:500, margin:'0 auto', aspectRatio:'1/1' }}>

      {/* Fixed graph — no parallax, no movement */}
      <div style={{ position:'absolute', inset:0 }}>

        {/* ── SVG connection lines + particles ── */}
        <svg viewBox={`0 0 ${SN_SIZE} ${SN_SIZE}`}
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', overflow:'visible' }}>
          <defs>
            {/* Glow filter for active lines */}
            <filter id="sn-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            {/* Strong glow for particles */}
            <filter id="sn-particle-glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            {/* Gradient for each active line — center (CR) to node (transparent) */}
            {SKILL_NODES.map((node, i) => {
              const p = snPos(i);
              const len = Math.sqrt((p.x-SN_CX)**2 + (p.y-SN_CY)**2);
              return (
                <linearGradient key={node.id} id={`sn-grad-${i}`}
                  x1={SN_CX} y1={SN_CY} x2={p.x} y2={p.y}
                  gradientUnits="userSpaceOnUse">
                  <stop offset="0%"   stopColor="#FFFFFF"  stopOpacity="0.95"/>
                  <stop offset="60%"  stopColor="#D4D4D8"  stopOpacity="0.45"/>
                  <stop offset="100%" stopColor="#71717A"  stopOpacity="0.1"/>
                </linearGradient>
              );
            })}
          </defs>

          {SKILL_NODES.map((node, i) => {
            const p     = snPos(i);
            const isAct = effectiveId === node.id;
            const lineLen = Math.sqrt((p.x-SN_CX)**2 + (p.y-SN_CY)**2);
            return (
              <g key={node.id}>
                {/* Dim base track */}
                <line x1={SN_CX} y1={SN_CY} x2={p.x} y2={p.y}
                  stroke={isAct ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.06)'}
                  strokeWidth={isAct ? 2 : 0.75}
                  style={{ transition:'stroke 0.4s ease, stroke-width 0.4s ease' }}
                />

                {/* Active: glowing gradient beam */}
                {isAct && (
                  <line x1={SN_CX} y1={SN_CY} x2={p.x} y2={p.y}
                    stroke={`url(#sn-grad-${i})`}
                    strokeWidth={1.5}
                    filter="url(#sn-glow)"
                  />
                )}

                {/* Always-on subtle flowing dashes */}
                {inView && (
                  <line x1={SN_CX} y1={SN_CY} x2={p.x} y2={p.y}
                    stroke={isAct ? '#FFFFFF' : 'rgba(255,255,255,0.16)'}
                    strokeWidth={isAct ? 1.2 : 0.6}
                    strokeDasharray={isAct ? '4 10' : '2 18'}
                    style={{
                      filter: isAct ? 'url(#sn-glow)' : 'none',
                      transition:'stroke 0.4s ease, stroke-width 0.4s ease, filter 0.4s ease',
                      animation:`sn-dash ${isAct ? 1.2 : (2.8 + i * 0.2)}s linear infinite`,
                      animationDelay:`${-i * 0.35}s`,
                      willChange:'stroke-dashoffset',
                    }}
                  />
                )}

                {/* Active: fast travelling particle */}
                {inView && isAct && (
                  <circle r={3} fill="#FFFFFF" filter="url(#sn-particle-glow)"
                    style={{ animation:`sn-particle-${i} 1.4s linear infinite` }}>
                    <animateMotion dur="1.4s" repeatCount="indefinite" rotate="auto">
                      <mpath xlinkHref={`#sn-path-${i}`}/>
                    </animateMotion>
                  </circle>
                )}
                {/* Hidden path for particle motion */}
                <path id={`sn-path-${i}`} d={`M${SN_CX},${SN_CY} L${p.x},${p.y}`} fill="none" stroke="none"/>
              </g>
            );
          })}
        </svg>

        {/* ── Center hub ── */}
        <div style={{
          position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)',
          width:88, height:88, borderRadius:'50%',
          background:'radial-gradient(circle at 38% 32%,#27272A,#09090B 72%)',
          border:'1.5px solid rgba(255,255,255,0.25)',
          display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:2,
          boxShadow:'0 0 0 1px rgba(255,255,255,0.06), 0 0 32px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 0 28px rgba(0,0,0,0.95)',
          opacity: inView ? 1 : 0,
          transition:'opacity 0.7s ease 0.15s',
          zIndex:2, userSelect:'none',
        }}>
          <span style={{ fontFamily:PODIUM, fontSize:'0.5rem', color:'#FFFFFF', letterSpacing:'0.12em', textTransform:'uppercase', lineHeight:1.4, textAlign:'center' }}>
            CORE<br/>SKILLS
          </span>
          {/* Slow rotating outer ring */}
          <div style={{ position:'absolute', inset:-14, borderRadius:'50%', border:'1px solid rgba(255,255,255,0.08)', borderTopColor:'rgba(255,255,255,0.3)', animation:'sn-hub-spin 8s linear infinite' }} />
          {/* Breathing glow ring */}
          <div style={{ position:'absolute', inset:-8, borderRadius:'50%', border:'1px solid rgba(255,255,255,0.1)', animation:'sn-ring 3.5s ease-in-out infinite' }} />
        </div>

        {/* ── Satellite skill nodes ── */}
        {SKILL_NODES.map((node, i) => {
          const p      = snPos(i);
          const pctX   = (p.x / SN_SIZE) * 100;
          const pctY   = (p.y / SN_SIZE) * 100;
          const isAct  = effectiveId === node.id;
          const isLock = lockedId === node.id;

          return (
            <div key={node.id}
              onMouseEnter={() => onNodeEnter(node.id)}
              onMouseLeave={onNodeLeave}
              onClick={() => onNodeClick(node.id)}
              style={{
                position:'absolute',
                left:`${pctX}%`, top:`${pctY}%`,
                /* Only scale on hover/active — no position shift */
                transform:`translate(-50%,-50%) scale(${isAct ? 1.2 : 1})`,
                width:62, height:62, borderRadius:'50%',
                background: isAct
                  ? 'radial-gradient(circle at 38% 32%,rgba(255,255,255,0.22),rgba(18,18,22,0.97) 70%)'
                  : 'radial-gradient(circle at 38% 32%,rgba(39,39,42,0.9),rgba(9,9,11,0.97) 70%)',
                border:`1.5px solid ${isAct ? '#FFFFFF' : isLock ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.14)'}`,
                display:'flex', alignItems:'center', justifyContent:'center',
                cursor:'pointer', zIndex: isAct ? 4 : 3,
                opacity: inView ? 1 : 0,
                boxShadow: isAct
                  ? '0 0 0 1px rgba(255,255,255,0.25), 0 0 24px rgba(255,255,255,0.28), inset 0 1px 0 rgba(255,255,255,0.14)'
                  : '0 0 0 1px rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.05)',
                transition: [
                  'transform 0.38s cubic-bezier(.23,1,.32,1)',
                  'border-color 0.3s ease',
                  'background 0.3s ease',
                  'box-shadow 0.35s ease',
                  `opacity 0.65s ease ${0.06 + i * 0.07}s`,
                ].join(','),
                /* Idle breathing pulse — stops when active */
                animation: isAct ? 'none' : `sn-pulse ${3.2 + i * 0.35}s ease-in-out infinite`,
                animationDelay: `${i * 0.28}s`,
                willChange:'transform, box-shadow',
                overflow:'visible',
              }}
            >
              {/* Rotating border arc — active only */}
              {isAct && (
                <div style={{
                  position:'absolute', inset:-5, borderRadius:'50%',
                  border:'1.5px solid transparent',
                  borderTopColor:'#FFFFFF', borderRightColor:'rgba(255,255,255,0.35)',
                  animation:'sn-node-spin 1.8s linear infinite',
                  pointerEvents:'none',
                }} />
              )}

              <span style={{
                fontFamily:INTER,
                fontSize:'0.47rem',
                color: isAct ? '#fff' : 'rgba(255,255,255,0.62)',
                letterSpacing:'0.06em',
                textTransform:'uppercase',
                textAlign:'center',
                lineHeight:1.35,
                padding:'0 5px',
                transition:'color 0.3s ease',
                userSelect:'none',
                pointerEvents:'none',
              }}>{node.label}</span>

              {/* Lock dot */}
              {isLock && (
                <div style={{ position:'absolute', top:-2, right:-2, width:7, height:7, borderRadius:'50%', background:'#FFFFFF', boxShadow:'0 0 10px #FFFFFF, 0 0 20px rgba(255,255,255,0.6)' }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════ SKILLS SECTION ══════════════════════════════════════ */
function Skills() {
  const [activeId, setActiveId] = useState(null);
  const [lockedId, setLockedId] = useState(null);
  const activeNode = SKILL_NODES.find(n => n.id === (lockedId || activeId)) || null;

  return (
    <SW id="skills" bg="#09090B">
      <SH dark eyebrow="Expertise" bg="SKILLS"
        title={<>My skill<br /><span style={{ color:'#71717A' }}>arsenal.</span></>}
        sub="An interactive skill network — hover or click any node to explore my expertise in depth."
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,380px),1fr))', gap:'clamp(2rem,5vw,5rem)', alignItems:'start' }}>
        <SkillNetwork setActiveId={setActiveId} lockedId={lockedId} setLockedId={setLockedId} />
        <SkillPanel node={activeNode} />
      </div>
    </SW>
  );
}

/* ══════════════════════ SERVICES ════════════════════════════════════════════ */
const SVCS = [
  {
    num:'01', Icon:Users, title:'Discord Community Management',
    short:'Full ongoing management of your Discord — moderation, engagement, member growth, and community health.',
    deliverables:['Moderation System Setup','Engagement Campaigns','Member Growth Strategy','Conflict Resolution','Health & Activity Reporting'],
    support:'Ongoing / per-package',
  },
  {
    num:'02', Icon:Layers, title:'Discord Server Setup & Development',
    short:'Complete server architecture built from zero — channels, categories, roles, permissions, verification, and branding.',
    deliverables:['Channel & Category Structure','Role Hierarchy & Permissions','Verification & Onboarding Flow','Custom Embeds & Server Branding','Ticket & Support Systems'],
    support:'3–5 days post-delivery',
  },
  {
    num:'03', Icon:Bot, title:'Discord Bot Setup & Configuration',
    short:'Full setup and configuration of popular Discord bots — tailored to your server\'s exact workflow and requirements.',
    deliverables:['Carl-bot / MEE6 / Dyno Setup','Reaction & Button Roles','Auto-Moderation Rules','Leveling & Reward Systems','Logging & Audit Configuration'],
    support:'3 days post-delivery',
  },
  {
    num:'04', Icon:Zap, title:'Discord Bot Automation',
    short:'Custom automation flows, scheduled messages, triggers, and slash commands — making your server run itself.',
    deliverables:['Custom Automation Flows','Scheduled Announcements','Welcome & Leave Messages','Role Trigger Automation','Command Customisation'],
    support:'3 days post-delivery',
  },
  {
    num:'05', Icon:Palette, title:'UI/UX Design',
    short:'Production-ready Figma designs for dashboards, landing pages, and web interfaces — with a full design system included.',
    deliverables:['Landing Page Design','Dashboard & Admin UI','Web Interface Design','Figma Component Library','Design System & Tokens'],
    support:'7 days post-delivery',
  },
];

function SvcCard({ svc, open, onToggle, i }) {
  const [ref, v] = useInView();
  const { Icon } = svc;
  return (
    <div ref={ref}
      onClick={onToggle}
      onMouseMove={e => {
        if (open) return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        el.style.setProperty('--shine-x', `${x*100}%`);
      }}
      style={{
        opacity:v?1:0, transform:v?'translateY(0)':'translateY(28px)',
        transition:`opacity .85s ease ${i*.07}s, transform .85s ease ${i*.07}s, border-color .3s, background .3s, box-shadow .3s`,
        border:`1px solid ${open?INK:LINE}`,
        borderRadius:'16px',
        background:open?'#FFFFFF':'rgba(255,255,255,0.72)',
        backdropFilter:'blur(10px)',
        boxShadow:open?'0 18px 45px rgba(0,0,0,0.06)':'0 2px 12px rgba(0,0,0,0.02)',
        cursor:'pointer', position:'relative', overflow:'hidden',
      }}>
      {/* Shimmer line on hover */}
      {!open && <div style={{ position:'absolute', top:0, left:'var(--shine-x,50%)', transform:'translateX(-50%)', width:1, height:'100%', background:'linear-gradient(to bottom,transparent,rgba(9,9,11,0.12),transparent)', pointerEvents:'none', opacity:.7 }} />}

      {/* Header */}
      <div style={{ padding:'1.25rem 1.65rem', display:'flex', justifyContent:'space-between', alignItems:'center', gap:'1.5rem' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'1.25rem' }}>
          <div style={{ width:44, height:44, borderRadius:'12px', border:`1px solid ${open?INK:LINE}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all .3s', background:open?INK:'#FFFFFF' }}>
            <Icon style={{ width:18, height:18, color:open?'#FFFFFF':INK, transition:'color .3s' }} />
          </div>
          <div>
            <div style={{ fontFamily:INTER, fontSize:'.62rem', fontWeight:600, color:open?INK:'#71717A', letterSpacing:'.14em', marginBottom:'.2rem', transition:'color .3s' }}>{svc.num}</div>
            <h3 style={{ fontFamily:PODIUM, color:INK, fontSize:'clamp(1rem,2vw,1.2rem)', textTransform:'uppercase', letterSpacing:'.03em', transition:'color .3s' }}>{svc.title}</h3>
          </div>
        </div>
        <div style={{ width:32, height:32, borderRadius:'9999px', border:`1px solid ${open?INK:LINE}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all .35s', background:open?INK:'#FFFFFF' }}>
          {open?<Minus style={{ width:13,height:13,color:'#FFFFFF' }}/>:<Plus style={{ width:13,height:13,color:INK }}/>}
        </div>
      </div>

      {/* Expandable body */}
      <div style={{ maxHeight:open?'420px':0, overflow:'hidden', transition:'max-height .58s cubic-bezier(.16,1,.3,1)' }}>
        <div style={{ padding:'0 1.65rem 1.65rem', borderTop:`1px solid ${LINE}` }}>
          <p style={{ fontFamily:INTER, color:MUTED, fontSize:'.9rem', lineHeight:1.8, margin:'1.15rem 0 1.35rem' }}>{svc.short}</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))', gap:'.65rem', marginBottom:'1.35rem' }}>
            {svc.deliverables.map(d => (
              <div key={d} style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
                <CheckCircle2 style={{ width:12,height:12,color:INK,flexShrink:0 }} />
                <span style={{ fontFamily:INTER, fontSize:'.76rem', color:'#3F3F46', letterSpacing:'.02em' }}>{d}</span>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:'1rem', borderTop:`1px solid ${LINE}` }}>
            <span style={{ fontFamily:INTER, fontSize:'.66rem', color:'#71717A', letterSpacing:'.08em', textTransform:'uppercase', fontWeight:600 }}>Support: {svc.support}</span>
            <a href="https://www.fiverr.com/rifat_designer9" target="_blank" rel="noopener noreferrer"
              style={{ display:'inline-flex', alignItems:'center', gap:'.45rem', fontFamily:INTER, fontSize:'.72rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:'#FFFFFF', background:INK, padding:'.55rem 1.15rem', borderRadius:'9999px', textDecoration:'none', transition:'all .2s' }}
              onMouseEnter={e => e.currentTarget.style.background='#27272A'}
              onMouseLeave={e => e.currentTarget.style.background=INK}>
              Get quote <ArrowUpRight style={{ width:12,height:12 }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Services() {
  const [open, setOpen] = useState(null);
  return (
    <SW id="services" bg="#F2F2F4" diag>
      <SH eyebrow="Services" bg="SERVICES"
        title={<>What I<br /><span style={{ color:'#71717A' }}>actually do.</span></>}
        sub="Five core services — all focused on Discord and UI/UX. No fluff, no filler."
      />
      <div style={{ display:'flex', flexDirection:'column', gap:'.75rem' }}>
        {SVCS.map((svc,i) => (
          <SvcCard key={svc.num} svc={svc} i={i} open={open===i} onToggle={()=>setOpen(open===i?null:i)} />
        ))}
      </div>
    </SW>
  );
}

/* ══════════════════════ PORTFOLIO — 3D tilt cards ═══════════════════════════ */
const PROJECTS = [
  {
    id:1, num:'01', title:'Apex Gaming Hub',
    tag:'Discord Server Setup · Gaming',
    desc:'Full server architecture for a competitive gaming community — ranked roles, tournament channels, verification system, and full bot configuration for 10K+ members.',
  },
  {
    id:2, num:'02', title:'CryptoVault Community',
    tag:'Bot Automation · Web3',
    desc:'Multi-layer bot automation system with security protocols, holder verification, tiered access roles, and moderation flows for a Web3 project.',
  },
  {
    id:3, num:'03', title:'Nebula Dashboard',
    tag:'UI/UX Design · SaaS',
    desc:'End-to-end dashboard UI design for a SaaS analytics platform — delivered as a structured Figma file with a full component library and design system.',
  },
  {
    id:4, num:'04', title:'Creator Circle',
    tag:'Server Setup · Community Mgmt',
    desc:'Discord server setup and ongoing community management for a content creator — subscription roles, giveaway bots, engagement systems, and moderation.',
  },
];

function ProjCard({ p, i }) {
  const [hov, setHov] = useState(false);
  const [ref, v] = useInView();
  const redirectType = p.redirectType || 'contact';
  const hasExternal = redirectType === 'external' && p.redirectUrl;
  const showLink = redirectType !== 'none';
  return (
    <div ref={ref}
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={e=>{setHov(false);tiltReset(e);}}
      onMouseMove={tilt}
      style={{
        opacity:v?1:0, transform:v?'translateY(0)':'translateY(36px)',
        transition:`opacity .85s ease ${i*.09}s, transform .85s ease ${i*.09}s, border-color .3s, box-shadow .3s`,
        border:`1px solid ${hov?'rgba(255,255,255,0.32)':'rgba(255,255,255,0.1)'}`,
        borderRadius:'20px',
        background: hov?'rgba(255,255,255,0.05)':'rgba(255,255,255,0.025)',
        overflow:'hidden', willChange:'transform', transformStyle:'preserve-3d',
        boxShadow: hov?'0 24px 60px rgba(0,0,0,0.45)':'none',
      }}>

      {/* ── Architectural header panel (compact for clean 100svh fit) ── */}
      <div style={{ position:'relative', padding:'1.35rem 1.65rem 1.15rem', overflow:'hidden', borderBottom:'1px solid rgba(255,255,255,0.08)', background: hov ? 'rgba(255,255,255,0.04)' : 'transparent', transition:'background .35s' }}>
        {/* Animated top accent bar */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:2.5, background:'#FFFFFF', opacity: hov?1:0.25, transition:'opacity .4s' }} />

        {/* Ghost outlined project number */}
        <div aria-hidden style={{
          position:'absolute', bottom:'-1rem', right:'1.25rem',
          fontFamily:PODIUM, fontSize:'5rem', lineHeight:1,
          color:'transparent', WebkitTextStroke:`1px ${hov?'rgba(255,255,255,0.18)':'rgba(255,255,255,0.07)'}`,
          userSelect:'none', pointerEvents:'none',
          transition:'color .4s, -webkit-text-stroke-color .4s',
        }}>{p.num}</div>

        {/* Tag pill */}
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:'0.7rem' }}>
          <span style={{ display:'inline-block', width:14, height:1.5, background: hov?'#FFFFFF':'#71717A', transition:'background .3s' }} />
          <span style={{ fontFamily:INTER, fontSize:'.62rem', fontWeight:600, color: hov?'#FFFFFF':'#A1A1AA', letterSpacing:'.14em', textTransform:'uppercase', transition:'color .3s' }}>{p.tag}</span>
        </div>

        {/* Title */}
        <h3 style={{ fontFamily:PODIUM, color:'#FFFFFF', fontSize:'clamp(1.15rem,2.1vw,1.45rem)', textTransform:'uppercase', letterSpacing:'.02em', lineHeight:1, position:'relative', zIndex:1 }}>{p.title}</h3>
      </div>

      {/* ── Description + CTA ── */}
      <div style={{ padding:'1.1rem 1.65rem' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'0.85rem' }}>
          <p style={{ fontFamily:INTER, fontSize:'.82rem', color:'rgba(255,255,255,0.62)', lineHeight:1.62, flex:1 }}>{p.desc}</p>
          {showLink && (
            hasExternal ? (
              <a href={p.redirectUrl} target="_blank" rel="noopener noreferrer"
                aria-label={`Open ${p.title}`}
                style={{ flexShrink:0, width:36, height:36, borderRadius:'9999px', border:`1px solid ${hov?'#FFFFFF':'rgba(255,255,255,0.18)'}`, background:hov?'#FFFFFF':'transparent', display:'flex', alignItems:'center', justifyContent:'center', color:hov?'#09090B':'#FFFFFF', textDecoration:'none', transition:'all .3s', marginLeft:'0.75rem' }}>
                <ArrowUpRight style={{ width:14,height:14 }} />
              </a>
            ) : (
              <a href="#contact" onClick={e=>{e.preventDefault();go('#contact');}}
                aria-label={`Inquire about ${p.title}`}
                style={{ flexShrink:0, width:36, height:36, borderRadius:'9999px', border:`1px solid ${hov?'#FFFFFF':'rgba(255,255,255,0.18)'}`, background:hov?'#FFFFFF':'transparent', display:'flex', alignItems:'center', justifyContent:'center', color:hov?'#09090B':'#FFFFFF', textDecoration:'none', transition:'all .3s', marginLeft:'0.75rem' }}>
                <ArrowUpRight style={{ width:14,height:14 }} />
              </a>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  const [projects, setProjects] = useState(() => getProjects());
  useEffect(() => subscribeStore(() => setProjects(getProjects())), []);
  return (
    <SW id="portfolio" bg="#09090B">
      <SH dark eyebrow="Featured Work" bg="WORK"
        title={<>Selected<br /><span style={{ color:'#71717A' }}>projects.</span></>}
        sub="Discord servers, bot systems, and UI/UX designs — built to the highest standard."
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap:'1rem' }}>
        {projects.map((p,i) => <ProjCard key={p.id} p={p} i={i} />)}
      </div>
    </SW>
  );
}

/* ══════════════════════ PROCESS ════════════════════════════════════════════ */
const PROC = [
  { n:'01', t:'Discovery', d:'Understanding your community — its purpose, audience, size, and goals before any planning begins.', Icon:Eye },
  { n:'02', t:'Architecture', d:'Mapping out every channel, role, permission level, and bot — structured so the server scales cleanly with your community.', Icon:Target },
  { n:'03', t:'Design & Build', d:'Building the full server or interface. Every detail — from embed colour to button labels — is considered and intentional.', Icon:Pen },
  { n:'04', t:'Configuration', d:'Bots, automation flows, triggers, and moderation rules — all tested and configured to your exact requirements.', Icon:Code },
  { n:'05', t:'Handoff & Support', d:'Full delivery with documentation, walkthrough, and post-delivery support so you can manage everything confidently.', Icon:Rocket },
];

function Process() {
  return (
    <SW id="process" bg="#F2F2F4" diag>
      <SH eyebrow="How I Work" bg="PROCESS"
        title={<>The<br /><span style={{ color:'#71717A' }}>process.</span></>}
        sub="Every project follows a proven framework — from first conversation to final delivery."
      />
      <div style={{ display:'flex', flexDirection:'column' }}>
        {PROC.map((s,i) => (
          <Reveal key={s.n} d={i*.1}>
            <div
              onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.85)'; }}
              onMouseLeave={e => { e.currentTarget.style.background='transparent'; }}
              style={{ display:'grid', gridTemplateColumns:'auto 1fr', gap:'0 2rem', paddingBottom:i<PROC.length-1?'clamp(0.95rem,1.9vh,1.75rem)':'.35rem', paddingTop:'.35rem', paddingLeft:'1.15rem', paddingRight:'1.15rem', transition:'background .3s', borderRadius:'14px' }}>
              {/* Step indicator */}
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
                <div style={{ width:52, height:52, borderRadius:'14px', border:`1px solid ${LINE}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, background:'#FFFFFF', boxShadow:'0 4px 16px rgba(0,0,0,0.04)', position:'relative', zIndex:1 }}>
                  <span style={{ fontFamily:PODIUM, fontWeight:800, color:INK, fontSize:'1rem', letterSpacing:'.04em' }}>{s.n}</span>
                </div>
                {i<PROC.length-1 && <div style={{ width:1, flex:1, background:'linear-gradient(to bottom,#D4D4D8,transparent)', marginTop:'.6rem' }} />}
              </div>
              {/* Content */}
              <div style={{ paddingTop:'.65rem' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'.75rem', marginBottom:'.6rem' }}>
                  <s.Icon style={{ width:16,height:16,color:MUTED,flexShrink:0 }} />
                  <h3 style={{ fontFamily:PODIUM, color:INK, fontSize:'clamp(1.1rem,2.2vw,1.4rem)', textTransform:'uppercase', letterSpacing:'.03em' }}>{s.t}</h3>
                </div>
                <p style={{ fontFamily:INTER, color:MUTED, fontSize:'.92rem', lineHeight:1.78, maxWidth:'560px' }}>{s.d}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SW>
  );
}

/* ══════════════════════ TESTIMONIALS ════════════════════════════════════════ */
const TESTI = [
  { text:"XOHAN rebuilt our Discord from the ground up. Every channel, role, and bot configuration is exactly right. Members immediately noticed how clean and professional it felt. No notes.", name:'Alex_Raven', role:'Gaming Community Owner', detail:'10K+ Members', initials:'AR' },
  { text:"Automation flows are flawless. Holder verification, tiered roles, and every bot configured with zero issues. Precise, fast, and professional — exactly what a Web3 project needs.", name:'CryptoVault_CEO', role:'Web3 Project Founder', detail:'DeFi Community', initials:'CV' },
  { text:"Dashboard design came out cleaner and more functional than I imagined. Figma files were properly structured with a real component system. Would work with XOHAN again without hesitation.", name:'SaaSFounder_X', role:'UI/UX Design Client', detail:'SaaS Startup', initials:'SF' },
];

function Testimonials() {
  const [testimonials, setTestimonials] = useState(() => getTestimonials());
  const [active, setActive] = useState(0);

  useEffect(() => subscribeStore(() => setTestimonials(getTestimonials())), []);

  const list = testimonials.length ? testimonials : TESTI;
  const safeActive = active % list.length;
  const prev = () => setActive(a=>(a-1+list.length)%list.length);
  const next = () => setActive(a=>(a+1)%list.length);
  const t = list[safeActive];
  const others = list.filter((_,i)=>i!==safeActive);

  return (
    <SW id="testimonials" bg="#09090B">
      <SH dark eyebrow="Client Voice" bg="WORDS"
        title={<>What clients<br /><span style={{ color:'#71717A' }}>actually say.</span></>}
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap:'1.5rem', alignItems:'start' }}>
        {/* Featured */}
        <Reveal d={.08}>
          <div
            style={{ border:'1px solid rgba(255,255,255,0.14)', borderRadius:'20px', padding:'clamp(2rem,4vw,3rem)', position:'relative', overflow:'hidden', backdropFilter:'blur(12px)', background:'rgba(255,255,255,0.03)' }}>
            {/* Decorative quote */}
            <div aria-hidden style={{ position:'absolute', top:'-2rem', left:'-1rem', fontFamily:PODIUM, fontSize:'12rem', color:'transparent', WebkitTextStroke:'1px rgba(255,255,255,0.06)', lineHeight:1, userSelect:'none', pointerEvents:'none', zIndex:0 }}>"</div>
            <div style={{ position:'relative', zIndex:1 }}>
              <div style={{ display:'flex', gap:3, marginBottom:'2rem' }}>
                {[...Array(5)].map((_,i)=>(
                  <Star key={i} style={{ width:13,height:13,fill: i < (t.rating || 5) ? '#fff' : 'transparent', color:'#fff', opacity: i < (t.rating || 5) ? .9 : .25 }} />
                ))}
              </div>
              <div key={active} style={{ fontFamily:PODIUM, color:'rgba(255,255,255,.92)', fontSize:'clamp(1.05rem,2vw,1.3rem)', lineHeight:1.52, letterSpacing:'.01em', marginBottom:'2.25rem', animation:'fade-in .45s ease forwards' }}>
                "{t.text}"
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'2.25rem' }}>
                <div style={{ width:44, height:44, borderRadius:'12px', border:'1px solid rgba(255,255,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:INTER, fontSize:'.72rem', fontWeight:700, color:'#FFFFFF', flexShrink:0, background:'rgba(255,255,255,0.06)' }}>{t.initials}</div>
                <div>
                  <div style={{ fontFamily:INTER, fontWeight:600, color:'#fff', fontSize:'.92rem' }}>{t.name}</div>
                  <div style={{ fontFamily:INTER, fontSize:'.72rem', color:'#A1A1AA', marginTop:2 }}>{t.role} · {t.detail}</div>
                </div>
              </div>
              {/* Nav controls */}
              <div style={{ display:'flex', gap:'.75rem', alignItems:'center' }}>
                {[prev,next].map((fn,k)=>(
                  <button key={k} onClick={fn}
                    aria-label={k===0?'Previous testimonial':'Next testimonial'}
                    style={{ width:38,height:38,borderRadius:'9999px',border:'1px solid rgba(255,255,255,0.18)',background:'transparent',color:'rgba(255,255,255,.7)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',transition:'border-color .2s,color .2s,background .2s' }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor='#FFFFFF';e.currentTarget.style.color='#09090B';e.currentTarget.style.background='#FFFFFF';}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.18)';e.currentTarget.style.color='rgba(255,255,255,.7)';e.currentTarget.style.background='transparent';}}>
                    {k===0?<ChevronLeft style={{ width:15,height:15 }}/>:<ChevronRight style={{ width:15,height:15 }}/>}
                  </button>
                ))}
                <span style={{ fontFamily:INTER, fontSize:'.7rem', color:'#71717A', marginLeft:'.35rem' }}>
                  {String(safeActive+1).padStart(2,'0')} / {String(list.length).padStart(2,'0')}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mini cards */}
        <div style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
          {others.map((tt,k)=>(
            <Reveal key={tt.name} d={.14+k*.08}>
              <div onClick={()=>setActive(list.indexOf(tt))}
                onMouseMove={tilt} onMouseLeave={tiltReset}
                style={{ border:'1px solid rgba(255,255,255,.1)', borderRadius:'16px', padding:'1.75rem', cursor:'pointer', background:'rgba(255,255,255,.025)', transition:'border-color .3s, background .3s', willChange:'transform', backdropFilter:'blur(6px)' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.32)';e.currentTarget.style.background='rgba(255,255,255,0.05)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.1)';e.currentTarget.style.background='rgba(255,255,255,.025)';tiltReset(e);}}>
                <div style={{ display:'flex', gap:3, marginBottom:'1rem' }}>
                  {[...Array(5)].map((_,i)=>(
                    <Star key={i} style={{ width:11,height:11,fill: i < (tt.rating || 5) ? '#fff' : 'transparent', color:'#fff', opacity: i < (tt.rating || 5) ? .75 : .22 }} />
                  ))}
                </div>
                <p style={{ fontFamily:INTER, color:'rgba(255,255,255,.62)', fontSize:'.84rem', lineHeight:1.72, marginBottom:'1.25rem' }}>"{tt.text.slice(0,100)}…"</p>
                <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
                  <div style={{ width:34,height:34,borderRadius:'10px',border:'1px solid rgba(255,255,255,.16)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:INTER,fontSize:'.65rem',fontWeight:700,color:'#FFFFFF' }}>{tt.initials}</div>
                  <div style={{ fontFamily:INTER, fontSize:'.72rem', color:'#A1A1AA' }}>{tt.name} · {tt.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SW>
  );
}

/* ══════════════════════ FAQ ═════════════════════════════════════════════════ */
const FAQS = [
  { q:'What Discord services do you offer?', a:'I offer five core services: Discord Community Management, Discord Server Setup & Development, Discord Bot Setup & Configuration, Discord Bot Automation, and UI/UX Design. Everything listed on this site is something I genuinely specialise in.' },
  { q:'How long does a Discord server setup take?', a:'A standard server setup takes 3–5 business days. More complex projects with extensive role hierarchies, multiple bot integrations, or custom automation flows may take up to 7–10 days. Timeline is always confirmed upfront.' },
  { q:'Do you offer ongoing community management?', a:'Yes. Community management is offered as an ongoing engagement — either as a standalone service or bundled with a server setup. Scope, schedule, and deliverables are agreed before we start.' },
  { q:'Which bots do you work with?', a:'I regularly configure Carl-bot, MEE6, Dyno, Ticket Tool, YAGPDB, and several others. If your required bot isn\'t listed, reach out — I\'m likely familiar with it or can learn it quickly.' },
  { q:'What platforms do you design UI/UX for?', a:'Primarily web — dashboards, landing pages, admin panels, and SaaS interfaces. All delivered as structured Figma files with components and a design system. I don\'t build frontend code as part of this service.' },
  { q:'Do you work with new communities or existing ones?', a:'Both. I can build a server from zero or audit and restructure an existing one. For existing servers I\'ll do a full review first and share findings before we agree on scope.' },
];

function FAQItem({ faq, open, onToggle, i }) {
  const [ref, v] = useInView();
  return (
    <div ref={ref} style={{ opacity:v?1:0, transform:v?'none':'translateY(20px)', transition:`opacity .8s ease ${i*.06}s, transform .8s ease ${i*.06}s`, borderBottom:`1px solid ${LINE}` }}>
      <button onClick={onToggle}
        style={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'clamp(0.9rem,1.7vh,1.25rem) 0', background:'none', border:'none', cursor:'pointer', textAlign:'left' }}
        onMouseEnter={e=>e.currentTarget.querySelector('.faq-q').style.color=INK}
        onMouseLeave={e=>e.currentTarget.querySelector('.faq-q').style.color=open?INK:'#27272A'}>
        <span className="faq-q" style={{ fontFamily:INTER, fontSize:'clamp(.95rem,1.7vw,1.08rem)', color:open?INK:'#27272A', fontWeight:600, letterSpacing:'-.01em', transition:'color .25s', paddingRight:'2rem' }}>
          {faq.q}
        </span>
        <div style={{ width:32, height:32, borderRadius:'9999px', border:`1px solid ${open?INK:LINE}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all .3s', background:open?INK:'#FFFFFF' }}>
          {open?<Minus style={{ width:13,height:13,color:'#FFFFFF' }}/>:<Plus style={{ width:13,height:13,color:INK }}/>}
        </div>
      </button>
      <div style={{ maxHeight:open?'280px':0, overflow:'hidden', transition:'max-height .52s cubic-bezier(.16,1,.3,1)' }}>
        <p style={{ fontFamily:INTER, color:MUTED, fontSize:'.92rem', lineHeight:1.8, paddingBottom:'1.25rem', maxWidth:720 }}>{faq.a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <SW id="faq" bg="#F2F2F4" diag>
      <SH eyebrow="FAQ" bg="FAQ"
        title={<>Common<br /><span style={{ color:'#71717A' }}>questions.</span></>}
        sub="Everything you need to know before we start working together."
      />
      <div style={{ maxWidth:820 }}>
        {FAQS.map((f,i)=>(
          <FAQItem key={f.q} faq={f} i={i} open={open===i} onToggle={()=>setOpen(open===i?null:i)} />
        ))}
      </div>
    </SW>
  );
}

/* ══════════════════════ CONTACT ═════════════════════════════════════════════ */
function CpField({ label, value, href }) {
  const [cp, setCp] = useState(false);
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'0.85rem', padding:'1.05rem 0', borderBottom:'1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontFamily:INTER, fontSize:'.62rem', fontWeight:600, color:'#71717A', textTransform:'uppercase', letterSpacing:'.16em', marginBottom:'.25rem' }}>{label}</div>
        {href
          ? <a href={href} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily:INTER, fontSize:'clamp(.82rem, 2.8vw, .92rem)', fontWeight:500, color:'#FFFFFF', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:5, maxWidth:'100%', transition:'opacity .2s' }}
              onMouseEnter={e=>e.currentTarget.style.opacity='0.72'}
              onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
              <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', minWidth:0 }}>{value}</span>
              <ArrowUpRight style={{ width:13,height:13,opacity:.65,flexShrink:0 }}/>
            </a>
          : <span style={{ fontFamily:INTER, fontSize:'clamp(.82rem, 2.8vw, .92rem)', fontWeight:500, color:'#FFFFFF', display:'block', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{value}</span>
        }
      </div>
      <button
        onClick={()=>{navigator.clipboard.writeText(value);setCp(true);setTimeout(()=>setCp(false),2000);}}
        aria-label={`Copy ${label}`}
        style={{ width:36, height:36, flexShrink:0, borderRadius:'9999px', border:`1px solid ${cp?'#FFFFFF':'rgba(255,255,255,0.18)'}`, background:cp?'#FFFFFF':'rgba(255,255,255,0.04)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'all .25s' }}>
        {cp?<Check style={{ width:13,height:13,color:'#09090B' }}/>:<Copy style={{ width:13,height:13,color:'#FFFFFF' }}/>}
      </button>
    </div>
  );
}

function Contact({ onTicketCreated }) {
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');
  const submit = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErr('Please fill in your name, email, and project details.');
      return;
    }
    setErr('');
    const ticket = createTicket({
      name: form.name,
      email: form.email,
      details: form.message,
    });
    onTicketCreated?.(ticket.id);
    setForm({ name:'', email:'', message:'' });
    setSent(true);
    setTimeout(()=>setSent(false), 3500);
  };

  return (
    <SW id="contact" bg="#09090B">
      <SH dark eyebrow="Get in Touch" bg="CONTACT"
        title={<>Let's build<br /><span style={{ color:'#71717A' }}>something real.</span></>}
        sub="Have a project in mind? I'd love to hear about it."
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap:'clamp(2rem,5vw,5rem)', alignItems:'start' }}>
        {/* Left */}
        <Reveal d={.05}>
          <CpField label="Email" value="rtiafnahta123@gmail.com" href="mailto:rtiafnahta123@gmail.com" />
          <CpField label="Fiverr" value="fiverr.com/rifat_designer9" href="https://www.fiverr.com/rifat_designer9" />
          <CpField label="Upwork" value="upwork.com/freelancers/~01571497042203e3c9" href="https://www.upwork.com/freelancers/~01571497042203e3c9?mp_source=share" />
          <CpField label="LinkedIn" value="rowson-khan-80240b373" href="https://www.linkedin.com/in/rowson-khan-80240b373/" />
          <CpField label="Discord" value="xohanisdead" />
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginTop:'1.5rem', padding:'.55rem 1.1rem', border:'1px solid rgba(255,255,255,0.16)', borderRadius:'9999px', background:'rgba(255,255,255,0.04)' }}>
            <span className="pulse-dot" style={{ width:7, height:7, borderRadius:'50%', background:'#22C55E', flexShrink:0 }} />
            <span style={{ fontFamily:INTER, fontSize:'.68rem', fontWeight:600, color:'rgba(255,255,255,0.85)', letterSpacing:'.08em', textTransform:'uppercase' }}>Currently available for new projects</span>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal d={.12}>
          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'1.1rem', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:'20px', padding:'clamp(1.5rem,3vw,2.15rem)', backdropFilter:'blur(12px)' }}>
            {[{k:'name',l:'Name',t:'text',ph:'Your name'},{k:'email',l:'Email',t:'email',ph:'your@email.com'}].map(f=>(
              <div key={f.k}>
                <label style={{ display:'block', fontFamily:INTER, fontSize:'.62rem', fontWeight:600, color:'#A1A1AA', textTransform:'uppercase', letterSpacing:'.15em', marginBottom:'.45rem' }}>{f.l}</label>
                <input type={f.t} placeholder={f.ph} required value={form[f.k]}
                  onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))}
                  style={{ width:'100%', padding:'.85rem 1rem', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:'12px', color:'#FFFFFF', fontFamily:INTER, fontSize:'.9rem', outline:'none', transition:'border-color .2s, background .2s', boxSizing:'border-box' }}
                  onFocus={e=>{e.target.style.borderColor='#FFFFFF';e.target.style.background='rgba(255,255,255,0.07)';}}
                  onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,0.12)';e.target.style.background='rgba(255,255,255,0.04)';}}
                />
              </div>
            ))}
            <div>
              <label style={{ display:'block', fontFamily:INTER, fontSize:'.62rem', fontWeight:600, color:'#A1A1AA', textTransform:'uppercase', letterSpacing:'.15em', marginBottom:'.45rem' }}>Project Details</label>
              <textarea rows={4} placeholder="Tell me about your project..." required value={form.message}
                onChange={e=>setForm(p=>({...p,message:e.target.value}))}
                style={{ width:'100%', padding:'.85rem 1rem', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:'12px', color:'#FFFFFF', fontFamily:INTER, fontSize:'.9rem', outline:'none', resize:'none', lineHeight:1.7, transition:'border-color .2s, background .2s', boxSizing:'border-box' }}
                onFocus={e=>{e.target.style.borderColor='#FFFFFF';e.target.style.background='rgba(255,255,255,0.07)';}}
                onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,0.12)';e.target.style.background='rgba(255,255,255,0.04)';}}
              />
            </div>
            {err && (
              <div style={{ fontFamily:INTER, fontSize:'.76rem', color:'#F87171' }}>{err}</div>
            )}
            <button type="submit"
              style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, padding:'1rem 2rem', background:'#FFFFFF', color:INK, fontFamily:INTER, fontSize:'.78rem', letterSpacing:'.12em', textTransform:'uppercase', fontWeight:700, border:'none', borderRadius:'9999px', cursor:'pointer', transition:'opacity .25s ease' }}
              onMouseEnter={e=>{e.currentTarget.style.opacity='0.88';}}
              onMouseLeave={e=>{e.currentTarget.style.opacity='1';}}>
              {sent?'Message Sent ✓':(<><Send style={{ width:14,height:14 }}/>Send Message</>)}
            </button>
          </form>
        </Reveal>
      </div>
    </SW>
  );
}

/* ══════════════════════ FOOTER ══════════════════════════════════════════════ */
function Footer({ onNavigate }) {
  const yr = new Date().getFullYear();
  const nav = onNavigate || go;
  return (
    <footer id="footer" style={{ background:'#F2F2F4', borderTop:'1px solid rgba(9,9,11,0.12)', padding:'clamp(2rem,4vh,3.25rem) 0', position:'relative', overflow:'hidden' }}>
      <div aria-hidden className="top-1/2 -translate-x-1/2 -translate-y-1/2 md:top-auto md:bottom-[-2.5rem] md:translate-y-0" style={{ position:'absolute', left:'50%', fontFamily:PODIUM, fontSize:'clamp(5.5rem,20vw,16rem)', color:'transparent', WebkitTextStroke:'1.5px rgba(9,9,11,0.06)', textTransform:'uppercase', lineHeight:1, userSelect:'none', pointerEvents:'none', whiteSpace:'nowrap' }}>
        {BRAND}
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left" style={{ maxWidth:1280, margin:'0 auto', padding:'0 clamp(1.25rem,5vw,4rem)', position:'relative', zIndex:1 }}>
        <button onClick={()=>nav('[aria-label="Hero"]')}
          style={{ fontFamily:PODIUM, fontWeight:700, color:INK, fontSize:'1.15rem', letterSpacing:'.2em', textTransform:'uppercase', background:'none', border:'none', cursor:'pointer', transition:'opacity .2s' }}
          onMouseEnter={e=>e.currentTarget.style.opacity='0.65'}
          onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
          {BRAND}
        </button>
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2.5 md:gap-6">
          {[['About','#about'],['Skills','#skills'],['Services','#services'],['Work','#portfolio'],['Process','#process'],['FAQ','#faq'],['Contact','#contact']].map(([l,h])=>(
            <button key={l} onClick={()=>nav(h)}
              style={{ fontFamily:INTER, fontSize:'.68rem', fontWeight:500, color:MUTED, textTransform:'uppercase', letterSpacing:'.15em', background:'none', border:'none', cursor:'pointer', transition:'color .2s' }}
              onMouseEnter={e=>e.currentTarget.style.color=INK}
              onMouseLeave={e=>e.currentTarget.style.color=MUTED}>{l}</button>
          ))}
        </nav>
        <span style={{ fontFamily:INTER, fontSize:'.68rem', color:MUTED }}>© {yr} Rowson Khan</span>
      </div>
    </footer>
  );
}

/* ══════════════════════ HERO DATA ══════════════════════════════════════════ */
const HERO_STATS = [
  { value:'250+', label:'Projects Completed' },
  { value:'5+',   label:'Years of Experience' },
  { value:'100%', label:'Quality Commitment'  },
];

/* ══════════════════════════════════════════════════════════════════════════════
   ROOT APP — Hero block is preserved EXACTLY. Do NOT modify.
═══════════════════════════════════════════════════════════════════════════════ */
/* ══════════════════════ HERO CONFIG (CTAs & Socials) ════════════════════════ */
const HERO_SOCIAL_LINKS = [
  { id: 'fiverr',   label: 'Fiverr',   url: 'https://www.fiverr.com/rifat_designer9' },
  { id: 'upwork',   label: 'Upwork',   url: 'https://www.upwork.com/freelancers/~01571497042203e3c9?mp_source=share' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rowson-khan-80240b373/' },
  { id: 'discord',  label: 'Discord',  url: 'https://discord.com/users/xohanisdead' },
];

function HeroSocialIcon({ id }) {
  switch (id) {
    case 'fiverr':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.25 16.25v-10h-10v-.625c0-1.034.841-1.875 1.875-1.875H10V0H8.125A5.632 5.632 0 0 0 2.5 5.625v.625H0V10h2.5v6.25H0V20h8.75v-3.75h-2.5V10h6.285v6.25H10V20h8.75v-3.75h-2.5z" />
          <circle cx="14.375" cy="1.875" r="1.875" />
        </svg>
      );
    case 'upwork':
      return (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'discord':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
    default:
      return null;
  }
}

const KINETIC_SECTIONS = [
  { selector:'[aria-label="Hero"]', label:'Hero',         dark:false },
  { selector:'#about',              label:'About',        dark:false },
  { selector:'#skills',             label:'Enterprise',   dark:true  },
  { selector:'#services',           label:'Services',     dark:false },
  { selector:'#portfolio',          label:'Work',         dark:true  },
  { selector:'#process',            label:'Process',      dark:false },
  { selector:'#testimonials',       label:'Client Voice', dark:true  },
  { selector:'#faq',                label:'FAQ',          dark:false },
  { selector:'#contact',            label:'Contact',      dark:true  },
  { selector:'#footer',             label:'Footer',       dark:false },
];

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.location.pathname.replace(/\/+$/, '') === '/admin' || window.location.hash === '#admin';
  });
  const [activeTicketId, setActiveTicketId] = useState(() => getCurrentTabTicketId());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(
        window.location.pathname.replace(/\/+$/, '') === '/admin' || window.location.hash === '#admin'
      );
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);
  const [activeSection, setActiveSection] = useState(0);
  const activeSectionRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const animTimerRef = useRef(null);
  const rafRef = useRef(null);
  const wheelAccumRef = useRef(0);
  const wheelResetRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const rm = !!reducedMotion;

  const animateScrollTo = (targetTop) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (rm) {
      window.scrollTo(0, targetTop);
      return;
    }
    const startY = window.scrollY;
    const diff = targetTop - startY;
    if (Math.abs(diff) < 2) {
      window.scrollTo(0, targetTop);
      return;
    }
    const duration = 620;
    const startTime = performance.now();
    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, Math.round(startY + diff * easeInOutCubic(progress)));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const navigateToIndex = (nextIdx) => {
    const clamped = Math.max(0, Math.min(KINETIC_SECTIONS.length - 1, nextIdx));
    const target = document.querySelector(KINETIC_SECTIONS[clamped].selector);
    if (!target) return;
    isAnimatingRef.current = true;
    wheelAccumRef.current = 0;
    activeSectionRef.current = clamped;
    setActiveSection(clamped);

    const isFooter = clamped === KINETIC_SECTIONS.length - 1;
    const targetTop = isFooter
      ? Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      : Math.round(target.getBoundingClientRect().top + window.scrollY);

    animateScrollTo(targetTop);
    clearTimeout(animTimerRef.current);
    animTimerRef.current = setTimeout(() => {
      isAnimatingRef.current = false;
    }, rm ? 80 : 680);
  };

  const scrollTo = (id) => {
    const idx = KINETIC_SECTIONS.findIndex(s => s.selector === id);
    if (idx !== -1) {
      navigateToIndex(idx);
    } else {
      const el = document.querySelector(id);
      if (el) animateScrollTo(Math.round(el.getBoundingClientRect().top + window.scrollY));
    }
  };

  useEffect(() => {
    if (isAdminRoute) return;
    const els = KINETIC_SECTIONS.map(s => document.querySelector(s.selector)).filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (isAnimatingRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = els.indexOf(entry.target);
            if (idx !== -1) {
              activeSectionRef.current = idx;
              setActiveSection(idx);
            }
          }
        });
      },
      { threshold: 0.5 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) return;
    const onWheel = (e) => {
      if (menuOpen || window.innerWidth < 768) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;

      const curIdx = activeSectionRef.current;
      const curEl = document.querySelector(KINETIC_SECTIONS[curIdx]?.selector);

      // Allow internal scrolling only when an expandable section genuinely overflows (> 16px)
      if (curIdx > 0 && curIdx < KINETIC_SECTIONS.length - 1 && curEl && curEl.scrollHeight > curEl.clientHeight + 16) {
        const canScrollDown = e.deltaY > 0 && curEl.scrollTop + curEl.clientHeight < curEl.scrollHeight - 4;
        const canScrollUp   = e.deltaY < 0 && curEl.scrollTop > 4;
        if (canScrollDown || canScrollUp) return;
      }

      e.preventDefault();
      if (isAnimatingRef.current) return;

      wheelAccumRef.current += e.deltaY;
      clearTimeout(wheelResetRef.current);
      wheelResetRef.current = setTimeout(() => { wheelAccumRef.current = 0; }, 120);

      if (Math.abs(wheelAccumRef.current) < 6) return;
      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      const nextIdx = curIdx + dir;
      if (nextIdx >= 0 && nextIdx < KINETIC_SECTIONS.length) {
        navigateToIndex(nextIdx);
      } else {
        wheelAccumRef.current = 0;
      }
    };

    const onKeyDown = (e) => {
      if (menuOpen || window.innerWidth < 768) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;

      const curIdx = activeSectionRef.current;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        if (!isAnimatingRef.current) navigateToIndex(curIdx + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (!isAnimatingRef.current) navigateToIndex(curIdx - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        navigateToIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        navigateToIndex(KINETIC_SECTIONS.length - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      clearTimeout(animTimerRef.current);
      clearTimeout(wheelResetRef.current);
    };
  }, [isAdminRoute, menuOpen, rm]);

  const navigateFromMenu = (selector) => {
    document.body.style.overflow = '';
    setMenuOpen(false);
    requestAnimationFrame(() => {
      scrollTo(selector);
    });
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [menuOpen]);

  const ease = [0.16, 1, 0.3, 1];
  const isDarkSection = KINETIC_SECTIONS[activeSection]?.dark;

  if (isAdminRoute) {
    return (
      <AdminPanel
        onExit={() => {
          if (window.location.pathname.replace(/\/+$/, '') === '/admin') {
            window.history.pushState({}, '', '/');
          } else if (window.location.hash === '#admin') {
            window.location.hash = '';
          }
          setIsAdminRoute(false);
        }}
      />
    );
  }

  return (
    <div style={{ background:'#03050F', color:'#fff', overflowX:'hidden' }}>

      {/* ══════════ HERO (100% Coded Recreation + Transparent Personal Portrait) ══════════ */}
      <section
        aria-label="Hero"
        className="relative w-full md:h-[100svh] md:min-h-[600px]"
        style={{
          overflow:'hidden',
          position:'relative',
          background:'#F0F0F2',
          color:'#09090B',
        }}
      >
        {/* ─── Exact Provided Hero Background + Decorative Accents ─── */}
        <motion.div
          aria-hidden="true"
          initial={rm ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: rm ? 0 : 0.65, ease }}
          style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:1 }}
        >
          <img
            src="/hero-bg.png"
            alt=""
            draggable={false}
            style={{
              position:'absolute',
              inset:0,
              width:'100%',
              height:'100%',
              objectFit:'cover',
              objectPosition:'center bottom',
              display:'block',
              userSelect:'none',
            }}
          />

          {/* Left-edge "+" crosshair */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 16 16"
            className="hidden md:block"
            style={{ position:'absolute', top:'19%', left:'1.4%' }}
          >
            <path d="M8 0V16M0 8H16" stroke="#52525B" strokeWidth="1" />
          </svg>

          {/* Top-right subtle geometric corner bracket */}
          <div
            className="hidden lg:block"
            style={{
              position:'absolute',
              top:'14%',
              right:'1.6%',
              width:'12px',
              height:'12px',
              borderTop:'1px solid #71717A',
              borderRight:'1px solid #71717A',
            }}
          />

          {/* Right-edge Animated Scroll Down indicator */}
          <div
            className="hidden lg:flex"
            style={{
              position:'absolute',
              right:'1.35rem',
              top:'38%',
              flexDirection:'column',
              alignItems:'center',
              gap:'10px',
              pointerEvents:'auto',
              zIndex:16,
            }}
          >
            <div style={{ width:'10px', height:'10px', borderTop:'1px solid #71717A', borderRight:'1px solid #71717A', marginBottom:'6px' }} />
            <span
              style={{
                fontFamily:INTER,
                fontSize:'0.64rem',
                letterSpacing:'0.18em',
                color:'#52525B',
                writingMode:'vertical-rl',
                userSelect:'none',
              }}
            >
              Scroll Down
            </span>
            <div style={{ position:'relative', width:'1px', height:'38px', background:'rgba(161,161,170,0.45)', overflow:'hidden' }}>
              {!rm && (
                <motion.div
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ position:'absolute', top:0, left:0, width:'100%', height:'45%', background:'#18181B' }}
                />
              )}
            </div>
            <button
              type="button"
              onClick={() => scrollTo('#about')}
              aria-label="Scroll down to About section"
              style={{
                width:'32px',
                height:'32px',
                borderRadius:'9999px',
                border:'1px solid #A1A1AA',
                background:'rgba(255,255,255,0.78)',
                color:'#18181B',
                display:'flex',
                alignItems:'center',
                justifyContent:'center',
                cursor:'pointer',
                transition:'border-color 0.2s, background-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#18181B'; e.currentTarget.style.background = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#A1A1AA'; e.currentTarget.style.background = 'rgba(255,255,255,0.78)'; }}
            >
              <motion.span
                animate={rm ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ display:'inline-flex', alignItems:'center', justifyContent:'center' }}
              >
                <ArrowDown style={{ width:13, height:13 }} />
              </motion.span>
            </button>
          </div>
        </motion.div>

        {/* ─── Transparent PNG Personal Portrait (Shifted slightly left to balance hero) ─── */}
        <motion.div
          initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: rm ? 0 : 0.85, delay: rm ? 0 : 0.3, ease }}
          className="hidden md:block pointer-events-none"
          style={{
            position:'absolute',
            right:'clamp(2.25rem, 8vw, 9.5rem)',
            bottom:'-2.5%',
            height:'clamp(560px, 95vh, 940px)',
            aspectRatio:'1 / 1',
            zIndex:4,
            filter:'drop-shadow(0 20px 38px rgba(0,0,0,0.2))',
          }}
        >
          <img
            src="/xohan-portrait.png"
            alt="Rowson Khan XOHAN"
            draggable={false}
            style={{
              width:'100%',
              height:'100%',
              objectFit:'contain',
              objectPosition:'center bottom',
              display:'block',
              userSelect:'none',
            }}
          />
        </motion.div>

        {/* ─── Foreground Hero Content (Fits cleanly inside 100svh on desktop) ─── */}
        <div className="relative z-10 flex flex-col justify-between md:h-full" style={{ position:'relative', zIndex:10 }}>

          {/* ─── Navigation Bar (Larger, no X logo, hamburger hidden on desktop) ─── */}
          <motion.header
            initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: rm ? 0 : 0.65, delay: rm ? 0 : 0.15, ease }}
            style={{
              display:'flex',
              alignItems:'center',
              justifyContent:'space-between',
              padding:'clamp(1.15rem, 2.5vh, 1.85rem) clamp(1.5rem, 4.5vw, 4rem)',
              gap:'1.5rem',
            }}
          >
            {/* Left: XOHAN wordmark (no X mark) + Hairline */}
            <div style={{ display:'flex', alignItems:'center', gap:'1rem', flex:'1 1 0' }}>
              <button
                type="button"
                onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
                style={{ display:'inline-flex', alignItems:'center', background:'none', border:'none', cursor:'pointer', padding:0 }}
                aria-label="XOHAN Home"
              >
                <span style={{ fontFamily:PODIUM, fontWeight:700, fontSize:'clamp(1.15rem, 1.65vw, 1.45rem)', letterSpacing:'0.24em', color:'#09090B', textTransform:'uppercase' }}>
                  {BRAND}
                </span>
              </button>
              <span className="hidden lg:inline-block" style={{ width:'clamp(56px, 7vw, 110px)', height:'1px', background:'#A1A1AA', marginLeft:'0.75rem' }} />
            </div>

            {/* Center: About | Services | Work | Contact */}
            <nav aria-label="Primary" className="hidden md:flex" style={{ alignItems:'center', gap:'clamp(1rem, 1.8vw, 1.6rem)' }}>
              {NAV_LINKS.map(({ label, id }, idx) => (
                <div key={id} style={{ display:'flex', alignItems:'center', gap:'clamp(1rem, 1.8vw, 1.6rem)' }}>
                  <button
                    type="button"
                    onClick={() => scrollTo('#' + id)}
                    style={{
                      fontFamily:INTER,
                      fontSize:'0.86rem',
                      fontWeight:500,
                      color:'#18181B',
                      background:'none',
                      border:'none',
                      cursor:'pointer',
                      padding:'0.3rem 0',
                      transition:'color 0.2s ease, opacity 0.2s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#000'; e.currentTarget.style.opacity = '0.65'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#18181B'; e.currentTarget.style.opacity = '1'; }}
                  >
                    {label}
                  </button>
                  {idx < NAV_LINKS.length - 1 && (
                    <span aria-hidden="true" style={{ width:'1px', height:'13px', background:'#D4D4D8' }} />
                  )}
                </div>
              ))}
            </nav>

            {/* Right: Get in touch button (desktop) + Hamburger (mobile ONLY) */}
            <div style={{ display:'flex', alignItems:'center', justifyContent:'flex-end', flex:'1 1 0' }}>
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="hidden md:inline-flex group"
                style={{
                  alignItems:'center',
                  gap:'0.7rem',
                  background:'#09090B',
                  color:'#FFFFFF',
                  border:'none',
                  borderRadius:'9999px',
                  padding:'0.46rem 0.5rem 0.46rem 1.25rem',
                  fontFamily:INTER,
                  fontSize:'0.82rem',
                  fontWeight:500,
                  cursor:'pointer',
                  transition:'background-color 0.25s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#27272A'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#09090B'; }}
              >
                <span>Get in touch</span>
                <span
                  style={{
                    width:'26px',
                    height:'26px',
                    borderRadius:'9999px',
                    background:'#FFFFFF',
                    color:'#09090B',
                    display:'inline-flex',
                    alignItems:'center',
                    justifyContent:'center',
                    transition:'transform 0.25s ease',
                  }}
                  className="group-hover:translate-x-0.5"
                >
                  <ArrowRight style={{ width:13, height:13 }} />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="flex md:hidden flex-col items-end justify-center gap-[5px] cursor-pointer rounded-full border border-zinc-900/15 bg-white/75 backdrop-blur-sm"
                style={{ width: 40, height: 40, padding: '0 10px' }}
              >
                <span style={{ display:'block', width:18, height:1.5, background:'#09090B', borderRadius:1 }} />
                <span style={{ display:'block', width:18, height:1.5, background:'#09090B', borderRadius:1 }} />
                <span style={{ display:'block', width:12, height:1.5, background:'#09090B', borderRadius:1 }} />
              </button>
            </div>
          </motion.header>

          {/* ─── Main Content (Left Text + Mobile Portrait) ─── */}
          <div className="px-5 pt-2 pb-0 md:px-[clamp(1.5rem,4.5vw,4rem)] md:py-[clamp(0.5rem,1.5vh,1.5rem)]" style={{ flex:1, display:'flex', alignItems:'center' }}>
            <div className="w-full max-w-[720px] pb-0 md:pb-[clamp(0.75rem,2vh,2rem)]">

              {/* WELCOME TO MY PORTFOLIO + hairline */}
              <motion.div
                initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: rm ? 0 : 0.5, delay: rm ? 0 : 0.45, ease }}
                className="flex items-center gap-3 md:gap-[1.1rem] mb-3 md:mb-[clamp(0.85rem,1.8vh,1.35rem)]"
              >
                <span className="text-[0.65rem] md:text-[clamp(0.7rem,1vw,0.82rem)] tracking-[0.18em] md:tracking-[0.28em] whitespace-nowrap" style={{ fontFamily:INTER, fontWeight:600, color:'#3F3F46', textTransform:'uppercase' }}>
                  WELCOME TO MY PORTFOLIO
                </span>
                <span className="flex-1 max-w-[72px] md:max-w-[115px] h-[1px] bg-[#A1A1AA]" />
              </motion.div>

              {/* Headline: VISION. / REIMAGINED. / FUTURE. */}
              <h1
                className="text-[clamp(2.35rem,11.2vw,3.45rem)] md:text-[clamp(3.15rem,min(7.4vw,11.6vh),6.5rem)]"
                style={{
                  fontFamily:PODIUM,
                  fontWeight:900,
                  lineHeight:0.92,
                  letterSpacing:'-0.025em',
                  textTransform:'uppercase',
                  margin:0,
                }}
              >
                <motion.span
                  initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: rm ? 0 : 0.55, delay: rm ? 0 : 0.56, ease }}
                  style={{ display:'block', color:'#09090B' }}
                >
                  VISION.
                </motion.span>
                <motion.span
                  initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: rm ? 0 : 0.55, delay: rm ? 0 : 0.68, ease }}
                  style={{ display:'block', color:'#09090B' }}
                >
                  REIMAGINED.
                </motion.span>
                <motion.span
                  initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: rm ? 0 : 0.55, delay: rm ? 0 : 0.80, ease }}
                  style={{ display:'block', color:'#71717A' }}
                >
                  FUTURE.
                </motion.span>
              </h1>

              {/* Supporting description */}
              <motion.p
                initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: rm ? 0 : 0.55, delay: rm ? 0 : 0.92, ease }}
                style={{
                  fontFamily:INTER,
                  fontSize:'clamp(0.95rem, 1.35vw, 1.16rem)',
                  lineHeight:1.58,
                  color:'#3F3F46',
                  maxWidth:'440px',
                  marginTop:'clamp(1rem, 2.2vh, 1.65rem)',
                }}
              >
                I design and build digital experiences, brands and communities that stand out.
              </motion.p>

              {/* Real HTML/CSS CTA Buttons: Explore My Work + Hire Me */}
              <div className="flex flex-wrap items-center gap-3 md:gap-[1.1rem] mt-5 md:mt-[clamp(1.25rem,2.6vh,2rem)]">
                <motion.button
                  type="button"
                  onClick={() => scrollTo('#portfolio')}
                  initial={rm ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: rm ? 0 : 0.5, delay: rm ? 0 : 1.04, ease }}
                  className="group px-5 py-3 md:px-[1.85rem] md:py-[0.95rem] text-[0.82rem] md:text-[0.88rem]"
                  style={{
                    display:'inline-flex',
                    alignItems:'center',
                    gap:'0.65rem',
                    background:'#09090B',
                    color:'#FFFFFF',
                    border:'none',
                    borderRadius:'9999px',
                    fontFamily:INTER,
                    fontWeight:500,
                    cursor:'pointer',
                    transition:'background-color 0.25s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#27272A'; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#09090B'; }}
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => scrollTo('#contact')}
                  initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: rm ? 0 : 0.5, delay: rm ? 0 : 1.12, ease }}
                  className="px-5 py-3 md:px-[1.95rem] md:py-[0.95rem] text-[0.82rem] md:text-[0.88rem]"
                  style={{
                    display:'inline-flex',
                    alignItems:'center',
                    justifyContent:'center',
                    gap:'0.55rem',
                    background:'rgba(255,255,255,0.82)',
                    color:'#18181B',
                    border:'1px solid #D4D4D8',
                    borderRadius:'9999px',
                    fontFamily:INTER,
                    fontWeight:500,
                    cursor:'pointer',
                    backdropFilter:'blur(8px)',
                    transition:'background-color 0.25s ease, border-color 0.25s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#FFFFFF'; e.currentTarget.style.borderColor = '#71717A'; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.82)'; e.currentTarget.style.borderColor = '#D4D4D8'; }}
                >
                  <span>Hire Me</span>
                </motion.button>
              </div>

              {/* Mobile Portrait (cleanly anchored directly onto the mobile info card with soft bottom fade) */}
              <div className="md:hidden mt-5 flex justify-center relative">
                <img
                  src="/xohan-portrait.png"
                  alt="Rowson Khan XOHAN"
                  draggable={false}
                  style={{
                    width:'min(76vw, 290px)',
                    height:'auto',
                    objectFit:'contain',
                    display:'block',
                    filter:'drop-shadow(0 12px 24px rgba(0,0,0,0.16))',
                    WebkitMaskImage:'linear-gradient(to bottom, #000 76%, transparent 100%)',
                    maskImage:'linear-gradient(to bottom, #000 76%, transparent 100%)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* ─── Mobile Bottom Info & 2x2 Stats Card (< md ONLY) ─── */}
          <div className="md:hidden px-4 pb-6 -mt-5 relative z-15">
            <div
              style={{
                background:'rgba(255,255,255,0.78)',
                backdropFilter:'blur(16px)',
                WebkitBackdropFilter:'blur(16px)',
                border:'1px solid rgba(255,255,255,0.92)',
                borderRadius:'18px',
                boxShadow:'0 12px 32px rgba(9,9,11,0.08)',
                padding:'1rem',
              }}
            >
              {/* Availability & Location row */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-900/10" style={{ fontFamily:INTER, fontSize:'0.75rem', color:'#27272A' }}>
                <span className="inline-flex items-center gap-2 font-medium">
                  <span style={{ width:7, height:7, borderRadius:'9999px', background:'#22C55E', display:'inline-block' }} />
                  <span>Available for Projects</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-zinc-600">
                  <MapPin style={{ width:13, height:13, color:'#18181B' }} />
                  <span>Dhaka, Bangladesh</span>
                </span>
              </div>

              {/* Clean 2x2 Grid: 3 Stats + Social Links */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { Icon: Briefcase, val: '300+', label: 'Projects' },
                  { Icon: Star,      val: '4.9',  label: 'Fiverr Rating' },
                  { Icon: Calendar,  val: '6+ Years', label: 'Experience' },
                ].map(({ Icon, val, label }) => (
                  <div key={label} className="flex items-center gap-2.5 p-2 rounded-xl bg-white/70 border border-zinc-900/6">
                    <Icon style={{ width:17, height:17, color:'#09090B', flexShrink:0 }} />
                    <div style={{ lineHeight:1.15, minWidth:0 }}>
                      <div style={{ fontFamily:INTER, fontWeight:700, fontSize:'0.95rem', color:'#09090B' }}>{val}</div>
                      <div style={{ fontFamily:INTER, fontSize:'0.66rem', color:'#52525B' }}>{label}</div>
                    </div>
                  </div>
                ))}

                {/* 4th cell: Quick Social Icons */}
                <div className="flex items-center justify-around gap-1 p-2 rounded-xl bg-white/70 border border-zinc-900/6">
                  {HERO_SOCIAL_LINKS.map((s) =>
                    s.url ? (
                      <a
                        key={s.id}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="p-1.5 text-zinc-900 inline-flex items-center justify-center"
                      >
                        <HeroSocialIcon id={s.id} />
                      </a>
                    ) : (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => scrollTo('#contact')}
                        aria-label={`${s.label} (Contact)`}
                        className="p-1.5 text-zinc-900 bg-transparent border-0 inline-flex items-center justify-center cursor-pointer"
                      >
                        <HeroSocialIcon id={s.id} />
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ─── Desktop Bottom Information Bar (md+ ONLY — untouched) ─── */}
          <motion.div
            className="hidden md:flex"
            initial={rm ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: rm ? 0 : 0.65, delay: rm ? 0 : 1.2, ease }}
            style={{
              flexWrap:'wrap',
              alignItems:'center',
              justifyContent:'space-between',
              gap:'1rem',
              paddingLeft:'clamp(1.5rem, 4.5vw, 4rem)',
              marginBottom:'clamp(1rem, 2.2vh, 1.75rem)',
              position:'relative',
              zIndex:15,
            }}
          >
            {/* Left: Availability + Location */}
            <div
              style={{
                display:'flex',
                flexWrap:'wrap',
                alignItems:'center',
                gap:'0.9rem',
                fontFamily:INTER,
                fontSize:'0.82rem',
                color:'#27272A',
              }}
            >
              <span style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem' }}>
                <span style={{ width:8, height:8, borderRadius:'9999px', background:'#22C55E', display:'inline-block' }} />
                <span>Available for Projects</span>
              </span>
              <span aria-hidden="true" style={{ color:'#A1A1AA' }}>/</span>
              <span style={{ display:'inline-flex', alignItems:'center', gap:'0.4rem' }}>
                <MapPin style={{ width:15, height:15, color:'#18181B' }} />
                <span>Dhaka, Bangladesh</span>
              </span>
            </div>

            {/* Right: Compact Translucent Asymmetrical Glass Bar (Single seamless skewed glass surface) */}
            <div
              style={{
                position:'relative',
                display:'flex',
                flexWrap:'wrap',
                alignItems:'center',
                gap:'clamp(1.25rem, 2.2vw, 2.1rem)',
                padding:'1.05rem clamp(1.75rem, 3.5vw, 3.25rem) 1.05rem clamp(4rem, 5vw, 4.75rem)',
                width:'fit-content',
              }}
            >
              {/* Single continuous glass surface + border with smooth rounded corners & 30deg diagonal left edge */}
              <div
                aria-hidden="true"
                style={{
                  position:'absolute',
                  top:0,
                  bottom:0,
                  left:'14px',
                  right:'-40px',
                  background:'rgba(255,255,255,0.56)',
                  backdropFilter:'blur(14px)',
                  WebkitBackdropFilter:'blur(14px)',
                  border:'1.5px solid rgba(255,255,255,0.88)',
                  borderRight:'none',
                  borderRadius:'16px 0 0 10px',
                  transform:'skewX(-30deg)',
                  transformOrigin:'bottom left',
                  boxShadow:'0 8px 28px rgba(0,0,0,0.06)',
                  pointerEvents:'none',
                  zIndex:0,
                }}
              />
              {/* 3 Statistics */}
              <div style={{ position:'relative', zIndex:1, display:'flex', flexWrap:'wrap', alignItems:'center', gap:'clamp(1.25rem, 2.2vw, 2.1rem)' }}>
                {[
                  { Icon: Briefcase, val: '300+',     label: 'Projects',         delay: 1.32 },
                  { Icon: Star,      val: '4.9',      label: 'Fiverr Rating',    delay: 1.40 },
                  { Icon: Calendar,  val: '6+ Years', label: 'Experience',       delay: 1.48 },
                ].map(({ Icon, val, label, delay }) => (
                  <motion.div
                    key={label}
                    initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: rm ? 0 : 0.4, delay: rm ? 0 : delay, ease }}
                    style={{
                      display:'flex',
                      alignItems:'center',
                      gap:'0.75rem',
                      paddingRight:'clamp(1.25rem, 2.2vw, 2.1rem)',
                      borderRight:'1px solid rgba(0,0,0,0.18)',
                    }}
                  >
                    <Icon style={{ width:20, height:20, color:'#09090B', flexShrink:0 }} />
                    <div style={{ lineHeight:1.18 }}>
                      <div style={{ fontFamily:INTER, fontWeight:700, fontSize:'1.12rem', color:'#09090B' }}>{val}</div>
                      <div style={{ fontFamily:INTER, fontSize:'0.74rem', color:'#18181B' }}>{label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* 4 Social Icons: Fiverr, Upwork, LinkedIn, Discord */}
              <motion.div
                initial={rm ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: rm ? 0 : 0.45, delay: rm ? 0 : 1.54 }}
                style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', gap:'1.2rem' }}
              >
                {HERO_SOCIAL_LINKS.map((s) =>
                  s.url ? (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      style={{
                        color:'#18181B',
                        display:'inline-flex',
                        alignItems:'center',
                        justifyContent:'center',
                        transition:'opacity 0.2s ease, transform 0.2s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.opacity = '0.65'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1)'; }}
                    >
                      <HeroSocialIcon id={s.id} />
                    </a>
                  ) : (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => scrollTo('#contact')}
                      aria-label={`${s.label} (Contact)`}
                      title={s.label}
                      style={{
                        color:'#18181B',
                        background:'none',
                        border:'none',
                        padding:0,
                        cursor:'pointer',
                        display:'inline-flex',
                        alignItems:'center',
                        justifyContent:'center',
                        transition:'opacity 0.2s ease, transform 0.2s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.opacity = '0.65'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1)'; }}
                    >
                      <HeroSocialIcon id={s.id} />
                    </button>
                  )
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ─── Mobile Navigation Drawer (Refined Monochrome Overlay) ─── */}
        <div
          aria-hidden={!menuOpen}
          style={{
            position:'fixed',
            inset:0,
            zIndex:50,
            background:'rgba(9,9,11,0.97)',
            backdropFilter:'blur(16px)',
            WebkitBackdropFilter:'blur(16px)',
            opacity:menuOpen?1:0,
            visibility:menuOpen?'visible':'hidden',
            pointerEvents:menuOpen?'auto':'none',
            transition:'opacity 0.35s cubic-bezier(0.22,1,0.36,1), visibility 0.35s',
          }}
        >
          <div
            style={{
              display:'flex',
              flexDirection:'column',
              justifyContent:'space-between',
              height:'100%',
              maxWidth:540,
              margin:'0 auto',
              padding:'max(1.25rem, env(safe-area-inset-top)) 1.5rem max(1.5rem, env(safe-area-inset-bottom))',
            }}
          >
            {/* Top Bar: Brand + Circular Close Button */}
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingBottom:'1rem', borderBottom:'1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ fontFamily:PODIUM, color:'#fff', fontWeight:700, fontSize:'1.25rem', letterSpacing:'0.22em', textTransform:'uppercase' }}>
                {BRAND}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                style={{
                  width:40,
                  height:40,
                  borderRadius:'9999px',
                  border:'1px solid rgba(255,255,255,0.2)',
                  background:'rgba(255,255,255,0.06)',
                  color:'#FFFFFF',
                  display:'inline-flex',
                  alignItems:'center',
                  justifyContent:'center',
                  cursor:'pointer',
                }}
              >
                <X style={{ width:18, height:18 }} />
              </button>
            </div>

            {/* Center: Numbered Navigation Rows */}
            <nav aria-label="Mobile navigation" style={{ display:'flex', flexDirection:'column', margin:'auto 0' }}>
              {NAV_LINKS.map(({ label, id }, i) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigateFromMenu('#' + id)}
                  style={{
                    display:'flex',
                    alignItems:'center',
                    justifyContent:'space-between',
                    width:'100%',
                    minHeight:64,
                    padding:'0.9rem 0.25rem',
                    background:'none',
                    border:'none',
                    borderBottom:'1px solid rgba(255,255,255,0.1)',
                    cursor:'pointer',
                    textAlign:'left',
                    opacity:menuOpen?1:0,
                    transform:menuOpen?'translateY(0)':'translateY(16px)',
                    transition:`opacity 0.35s ease ${i*60+80}ms, transform 0.35s ease ${i*60+80}ms`,
                  }}
                >
                  <div style={{ display:'flex', alignItems:'baseline', gap:'1rem' }}>
                    <span style={{ fontFamily:INTER, fontSize:'0.72rem', fontWeight:600, color:'#71717A', letterSpacing:'0.14em' }}>
                      0{i + 1}
                    </span>
                    <span style={{ fontFamily:PODIUM, color:'#FFFFFF', fontSize:'clamp(1.75rem, 8vw, 2.5rem)', textTransform:'uppercase', letterSpacing:'0.03em', lineHeight:1 }}>
                      {label}
                    </span>
                  </div>
                  <span
                    style={{
                      width:34,
                      height:34,
                      borderRadius:'9999px',
                      border:'1px solid rgba(255,255,255,0.18)',
                      color:'rgba(255,255,255,0.8)',
                      display:'inline-flex',
                      alignItems:'center',
                      justifyContent:'center',
                    }}
                  >
                    <ArrowUpRight style={{ width:15, height:15 }} />
                  </span>
                </button>
              ))}
            </nav>

            {/* Bottom: Get in Touch CTA + Status */}
            <div style={{ display:'flex', flexDirection:'column', gap:'1rem', paddingTop:'1.25rem', borderTop:'1px solid rgba(255,255,255,0.1)' }}>
              <button
                type="button"
                onClick={() => navigateFromMenu('#contact')}
                style={{
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'space-between',
                  width:'100%',
                  padding:'0.85rem 1rem 0.85rem 1.35rem',
                  borderRadius:'9999px',
                  background:'#FFFFFF',
                  color:'#09090B',
                  border:'none',
                  cursor:'pointer',
                  fontFamily:INTER,
                  fontSize:'0.88rem',
                  fontWeight:600,
                }}
              >
                <span>Get in touch</span>
                <span style={{ width:30, height:30, borderRadius:'9999px', background:'#09090B', color:'#FFFFFF', display:'inline-flex', alignItems:'center', justifyContent:'center' }}>
                  <ArrowRight style={{ width:14, height:14 }} />
                </span>
              </button>

              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', fontFamily:INTER, fontSize:'0.72rem', color:'#A1A1AA' }}>
                <span style={{ display:'inline-flex', alignItems:'center', gap:'0.45rem' }}>
                  <span style={{ width:7, height:7, borderRadius:'9999px', background:'#22C55E', display:'inline-block' }} />
                  Available for Projects
                </span>
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

      </section>{/* /hero */}

      {/* ══════════ BELOW-HERO FULL-SCREEN KINETIC SECTIONS (2–9) + FOOTER (10) ══════════ */}
      <AboutSection onNavigate={scrollTo} topSlot={<MarqueeBand />} />
      <Skills />
      <ServicesSection />
      <Portfolio />
      <ProcessSection />
      <Testimonials />
      <FAQSection onNavigate={scrollTo} />
      <Contact onTicketCreated={(id) => setActiveTicketId(id)} />
      <Footer onNavigate={scrollTo} />

      <VisitorTicketChat
        ticketId={activeTicketId}
        onTicketClosed={() => setActiveTicketId(null)}
      />

      {/* ─── Subtle Right-Edge Kinetic Section Indicator (hidden on Hero & mobile) ─── */}
      {activeSection > 0 && (
        <nav
          aria-label="Section progress"
          className="hidden md:flex"
          style={{
            position:'fixed',
            right:'1.25rem',
            top:'50%',
            transform:'translateY(-50%)',
            flexDirection:'column',
            alignItems:'center',
            gap:'0.55rem',
            zIndex:40,
            padding:'0.65rem 0.45rem',
            borderRadius:'9999px',
            background: isDarkSection ? 'rgba(255,255,255,0.06)' : 'rgba(9,9,11,0.05)',
            backdropFilter:'blur(10px)',
            border: isDarkSection ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(9,9,11,0.1)',
          }}
        >
          {KINETIC_SECTIONS.map((s, idx) => {
            const act = activeSection === idx;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => navigateToIndex(idx)}
                aria-label={`Go to ${s.label}`}
                title={s.label}
                style={{
                  width: act ? 8 : 6,
                  height: act ? 20 : 6,
                  borderRadius:'9999px',
                  border:'none',
                  padding:0,
                  cursor:'pointer',
                  background: act
                    ? (isDarkSection ? '#FFFFFF' : '#09090B')
                    : (isDarkSection ? 'rgba(255,255,255,0.28)' : 'rgba(9,9,11,0.25)'),
                  transition:'all 0.3s cubic-bezier(0.16,1,0.3,1)',
                }}
              />
            );
          })}
        </nav>
      )}

    </div>
  );
}