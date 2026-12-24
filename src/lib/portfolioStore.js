/* ══════════════════════════════════════════════════════════════════════════════
   XOHAN PORTFOLIO STORE & LIVE TICKET ENGINE
   Syncs Featured Work, Client Voice, FAQs, and Live Visitor Chat Tickets across
   open tabs in real time via localStorage + BroadcastChannel.
   ══════════════════════════════════════════════════════════════════════════════ */

const KEYS = {
  PROJECTS: 'xohan_cms_projects_v1',
  TESTIMONIALS: 'xohan_cms_testimonials_v1',
  FAQS: 'xohan_cms_faqs_v1',
  TICKETS: 'xohan_cms_tickets_v1',
  ADMIN_AUTH: 'xohan_admin_auth_v1',
  VISITOR_TICKET: 'xohan_visitor_ticket_session_v1',
};

const CHANNEL_NAME = 'xohan_portfolio_realtime_v1';
const HEARTBEAT_TIMEOUT_MS = 16000;

const ADMIN_HASHES = {
  email: 'a9889df28b11317c7fa7631e594603240351c957aaae11e38103466ebd5bafcd',
  password: '393ee753c585ef12d49673b1d0b8a8587216fbb4cd18571f6f6d08d1893e58a8',
  route: '4a972e5f8ac7a06a34b8b5ca710f30fe38f1273a519b7510bf18bd2d107fa94c',
};

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function checkSecretAdminRoute() {
  if (typeof window === 'undefined') return false;
  const rawSlug = window.location.pathname.replace(/^\/+|\/+$/g, '') || window.location.hash.replace(/^#\/?/, '');
  if (!rawSlug) return false;
  const customSlug = (import.meta.env.VITE_ADMIN_PATH || '').replace(/^\/+|\/+$/g, '');
  if (customSlug) {
    return rawSlug === customSlug;
  }
  const slugHash = await sha256Hex(rawSlug);
  return slugHash === ADMIN_HASHES.route;
}

export const DEFAULT_PROJECTS = [
  {
    id: 1,
    num: '01',
    title: 'Apex Gaming Hub',
    tag: 'Discord Server Setup · Gaming',
    desc: 'Full gaming community built from scratch — tournament channels, LFG matchmaking, custom Carl-bot reaction roles, and XP progression.',
    metrics: ['1,200+ Members', 'Custom Onboarding', 'Auto-Moderation'],
    year: '2024',
    redirectType: 'contact',
    redirectUrl: '',
  },
  {
    id: 2,
    num: '02',
    title: 'CryptoVault Community',
    tag: 'Bot Automation · Web3',
    desc: 'Token-gated Discord with automated holder verification, live price alert feeds, ticket support system, and scheduled announcement flows.',
    metrics: ['Token Gated', 'Automated Flows', 'Zero-Spam Security'],
    year: '2024',
    redirectType: 'contact',
    redirectUrl: '',
  },
  {
    id: 3,
    num: '03',
    title: 'Nebula Dashboard',
    tag: 'UI/UX Design · SaaS',
    desc: 'Clean dark-mode SaaS analytics dashboard designed in Figma — component library, responsive grid system, and interactive data visualisations.',
    metrics: ['Figma System', '40+ Components', 'Dark Mode'],
    year: '2024',
    redirectType: 'contact',
    redirectUrl: '',
  },
  {
    id: 4,
    num: '04',
    title: 'Creator Circle',
    tag: 'Community Management · Creator',
    desc: 'Ongoing management and growth for a content creator community — weekly events, mod team training, engagement campaigns, and analytics.',
    metrics: ['3x Engagement', 'Mod Playbook', 'Weekly Events'],
    year: '2023',
    redirectType: 'contact',
    redirectUrl: '',
  },
  {
    id: 5,
    num: '05',
    title: 'Velox Storefront',
    tag: 'UI/UX Design · E-Commerce',
    desc: 'Modern e-commerce web interface designed in Figma — high-converting product pages, checkout flow, and full mobile responsive layouts.',
    metrics: ['High Conversion', 'Mobile First', 'Design Tokens'],
    year: '2023',
    redirectType: 'contact',
    redirectUrl: '',
  },
  {
    id: 6,
    num: '06',
    title: 'EduStream Academy',
    tag: 'Server Setup & Bots · Education',
    desc: 'Structured student community with automated course-role assignment, private Q&A ticket rooms, study timers, and staff workflows.',
    metrics: ['Course Roles', 'Ticket System', '800+ Students'],
    year: '2023',
    redirectType: 'contact',
    redirectUrl: '',
  },
];

export const DEFAULT_TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Marcus T.',
    role: 'Gaming Community Founder',
    initials: 'MT',
    rating: 5,
    text: 'Rowson completely transformed our Discord server. He built everything from scratch in 3 days — channels, roles, bots, verification — and the whole community loved it immediately.',
    detail: '1,200+ members · Server Setup',
  },
  {
    id: 't-2',
    name: 'Elena V.',
    role: 'Web3 Project Lead',
    initials: 'EV',
    rating: 5,
    text: 'The bot automation XOHAN set up saved our team hours every week. Onboarding is completely hands-free now, and our moderation is effortless.',
    detail: 'CryptoVault · Bot Automation',
  },
  {
    id: 't-3',
    name: 'Devon K.',
    role: 'SaaS Product Owner',
    initials: 'DK',
    rating: 5,
    text: 'Cleanest Figma dashboard I\'ve worked with. Every component was properly named, structured, and ready for our developers to build from immediately.',
    detail: 'Nebula Dashboard · UI/UX Design',
  },
];

export const DEFAULT_FAQS = [
  {
    id: 'services',
    iconName: 'Layers',
    q: 'What services do you offer?',
    a: 'I provide UI/UX design, website design and development, and application design for desktop, iOS, and Android platforms — alongside Discord server setup, community management systems, custom Discord bots, and automation workflows.',
  },
  {
    id: 'timeline',
    iconName: 'Clock',
    q: 'How long does a project typically take?',
    a: 'Timelines depend on scope: a standard Discord server setup or UI/UX landing page usually takes 3–5 business days, while full websites, multi-platform app designs, or custom bot automation systems take 1–2+ weeks. Exact schedules are always confirmed upfront.',
  },
  {
    id: 'platforms',
    iconName: 'Code',
    q: 'What platforms do you design and build for?',
    a: 'I design and build responsive websites and web applications, plus UI/UX systems for desktop, iOS, and Android platforms. Every project focuses on clarity, usability, and functional quality.',
  },
  {
    id: 'bots',
    iconName: 'Bot',
    q: 'Do you build custom Discord bots and automation?',
    a: "Yes. Beyond configuring established tools like Carl-bot, MEE6, Dyno, and Ticket Tool, I build custom Discord bots, slash commands, integrations, and automated workflows tailored to your server's exact needs.",
  },
  {
    id: 'communities',
    iconName: 'Users',
    q: 'Do you work with new communities or existing ones?',
    a: 'Both. I can build a Discord server and community management system from scratch, or audit, restructure, and upgrade an existing server with better organization, automation, and security.',
  },
  {
    id: 'process',
    iconName: 'Briefcase',
    q: 'How does your process work from start to finish?',
    a: 'Every project follows a structured workflow: understanding your vision and goals, planning the structure and technical direction, designing and developing the solution, configuring integrations and testing everything, and delivering with full guidance and ongoing support.',
  },
];

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function broadcastUpdate(type) {
  try {
    window.dispatchEvent(new CustomEvent('xohan:store-updated', { detail: { type } }));
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type, ts: Date.now() });
      ch.close();
    }
  } catch {
    // Ignore BroadcastChannel errors in restricted environments
  }
}

function safeWrite(key, value, type) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    broadcastUpdate(type);
  } catch {
    // Ignore quota errors
  }
}

export function subscribeStore(callback) {
  const onCustom = (e) => callback(e.detail?.type || 'all');
  const onStorage = (e) => {
    if (Object.values(KEYS).includes(e.key)) {
      callback('storage');
    }
  };

  window.addEventListener('xohan:store-updated', onCustom);
  window.addEventListener('storage', onStorage);

  let ch = null;
  if (typeof BroadcastChannel !== 'undefined') {
    ch = new BroadcastChannel(CHANNEL_NAME);
    ch.onmessage = (e) => callback(e.data?.type || 'broadcast');
  }

  return () => {
    window.removeEventListener('xohan:store-updated', onCustom);
    window.removeEventListener('storage', onStorage);
    if (ch) ch.close();
  };
}

/* ─── CMS: Featured Work ─── */
export function getProjects() {
  return safeRead(KEYS.PROJECTS, DEFAULT_PROJECTS);
}

export function saveProjects(list) {
  const normalized = list.map((item, i) => ({
    ...item,
    num: String(i + 1).padStart(2, '0'),
  }));
  safeWrite(KEYS.PROJECTS, normalized, 'projects');
  return normalized;
}

/* ─── CMS: Client Voice (Testimonials) ─── */
export function getTestimonials() {
  return safeRead(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS);
}

export function saveTestimonials(list) {
  safeWrite(KEYS.TESTIMONIALS, list, 'testimonials');
  return list;
}

/* ─── CMS: FAQ ─── */
export function getFaqs() {
  return safeRead(KEYS.FAQS, DEFAULT_FAQS);
}

export function saveFaqs(list) {
  safeWrite(KEYS.FAQS, list, 'faqs');
  return list;
}

/* ─── Admin Auth (in-memory only — never persisted to localStorage/sessionStorage) ─── */
export function isAdminAuthenticated() {
  return false;
}

export async function loginAdmin(email, password) {
  const envEmail = import.meta.env.VITE_ADMIN_EMAIL;
  const envPassword = import.meta.env.VITE_ADMIN_PASSWORD;
  if (envEmail && envPassword) {
    return email.trim().toLowerCase() === envEmail.toLowerCase() && password === envPassword;
  }
  const [eHash, pHash] = await Promise.all([
    sha256Hex(email.trim().toLowerCase()),
    sha256Hex(password),
  ]);
  return eHash === ADMIN_HASHES.email && pHash === ADMIN_HASHES.password;
}

export function logoutAdmin() {
  try {
    sessionStorage.removeItem(KEYS.ADMIN_AUTH);
  } catch {
    // Ignore storage error
  }
}

/* ─── Live Visitor Tickets & Contact Directory ─── */
function normalizeTickets(tickets) {
  const now = Date.now();
  let changed = false;
  const next = tickets.map((t) => {
    if (t.status === 'online' && now - (t.lastHeartbeat || t.createdAt) > HEARTBEAT_TIMEOUT_MS) {
      changed = true;
      return { ...t, status: 'closed', closedAt: now };
    }
    return t;
  });
  if (changed) {
    safeWrite(KEYS.TICKETS, next, 'tickets');
  }
  return next;
}

export function getTickets() {
  const raw = safeRead(KEYS.TICKETS, []);
  return normalizeTickets(Array.isArray(raw) ? raw : []);
}

export function getTicketById(ticketId) {
  if (!ticketId) return null;
  return getTickets().find((t) => t.id === ticketId) || null;
}

export function createTicket({ name, email, details }) {
  const now = Date.now();
  const ticket = {
    id: `tkt_${now}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim(),
    email: email.trim(),
    details: details.trim(),
    status: 'online',
    createdAt: now,
    lastHeartbeat: now,
    closedAt: null,
    unreadByAdmin: true,
    extraContacts: [],
    messages: [
      {
        id: `msg_${now}`,
        sender: 'visitor',
        text: details.trim(),
        ts: now,
      },
    ],
  };

  const current = getTickets();
  safeWrite(KEYS.TICKETS, [ticket, ...current], 'tickets');

  // Keep active ticket ONLY in sessionStorage (cleared when tab/browser closes)
  try {
    sessionStorage.setItem(KEYS.VISITOR_TICKET, ticket.id);
  } catch {
    // Ignore
  }
  return ticket;
}

export function getCurrentTabTicketId() {
  try {
    return sessionStorage.getItem(KEYS.VISITOR_TICKET);
  } catch {
    return null;
  }
}

export function clearCurrentTabTicketId() {
  try {
    sessionStorage.removeItem(KEYS.VISITOR_TICKET);
  } catch {
    // Ignore
  }
}

export function heartbeatTicket(ticketId) {
  if (!ticketId) return;
  const tickets = safeRead(KEYS.TICKETS, []);
  let updated = false;
  const next = tickets.map((t) => {
    if (t.id === ticketId && t.status === 'online') {
      updated = true;
      return { ...t, lastHeartbeat: Date.now() };
    }
    return t;
  });
  if (updated) {
    safeWrite(KEYS.TICKETS, next, 'tickets');
  }
}

export function closeTicket(ticketId) {
  if (!ticketId) return;
  const tickets = safeRead(KEYS.TICKETS, []);
  let updated = false;
  const next = tickets.map((t) => {
    if (t.id === ticketId && t.status === 'online') {
      updated = true;
      return { ...t, status: 'closed', closedAt: Date.now() };
    }
    return t;
  });
  if (updated) {
    safeWrite(KEYS.TICKETS, next, 'tickets');
  }
  clearCurrentTabTicketId();
}

export function markTicketRead(ticketId) {
  if (!ticketId) return;
  const tickets = safeRead(KEYS.TICKETS, []);
  let updated = false;
  const next = tickets.map((t) => {
    if (t.id === ticketId && t.unreadByAdmin) {
      updated = true;
      return { ...t, unreadByAdmin: false };
    }
    return t;
  });
  if (updated) {
    safeWrite(KEYS.TICKETS, next, 'tickets');
  }
}

export function sendTicketMessage(ticketId, sender, text) {
  const clean = text.trim();
  if (!ticketId || !clean) return null;
  const tickets = getTickets();
  const target = tickets.find((t) => t.id === ticketId);
  if (!target || target.status !== 'online') return null;

  const now = Date.now();
  const msg = {
    id: `msg_${now}_${Math.random().toString(36).slice(2, 6)}`,
    sender, // 'visitor' | 'admin'
    text: clean,
    ts: now,
  };

  const next = tickets.map((t) =>
    t.id === ticketId
      ? {
          ...t,
          lastHeartbeat: sender === 'visitor' ? now : t.lastHeartbeat,
          unreadByAdmin: sender === 'visitor',
          messages: [...(t.messages || []), msg],
        }
      : t
  );
  safeWrite(KEYS.TICKETS, next, 'tickets');
  return msg;
}

export function addExtraContact(ticketId, { type, label, value }) {
  const cleanVal = value.trim();
  if (!ticketId || !cleanVal) return;
  const tickets = getTickets();
  const next = tickets.map((t) => {
    if (t.id !== ticketId) return t;
    const entry = {
      id: `cnt_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      type: type || 'Other',
      label: (label || type || 'Contact').trim(),
      value: cleanVal,
    };
    return {
      ...t,
      extraContacts: [...(t.extraContacts || []), entry],
    };
  });
  safeWrite(KEYS.TICKETS, next, 'tickets');
}

export function removeExtraContact(ticketId, contactId) {
  const tickets = getTickets();
  const next = tickets.map((t) =>
    t.id === ticketId
      ? { ...t, extraContacts: (t.extraContacts || []).filter((c) => c.id !== contactId) }
      : t
  );
  safeWrite(KEYS.TICKETS, next, 'tickets');
}

export function deleteTickets(ticketIds) {
  const idSet = new Set(Array.isArray(ticketIds) ? ticketIds : [ticketIds]);
  const tickets = getTickets().filter((t) => !idSet.has(t.id));
  safeWrite(KEYS.TICKETS, tickets, 'tickets');
}
