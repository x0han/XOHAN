import { useState, useEffect, useRef } from 'react';
import {
  MessageSquare, Briefcase, Star, HelpCircle,
  LogOut, ArrowLeft, Eye, EyeOff, Lock,
  Trash2, CheckSquare, Square, Send, Plus,
  Mail, Phone, MessageCircle, Globe, User,
  Copy, Check, RotateCcw, Edit3, X, Wifi, WifiOff,
  ArrowUpRight, Link2,
} from 'lucide-react';
import {
  DEFAULT_PROJECTS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_FAQS,
  getProjects,
  saveProjects,
  getTestimonials,
  saveTestimonials,
  getFaqs,
  saveFaqs,
  getTickets,
  markTicketRead,
  sendTicketMessage,
  addExtraContact,
  removeExtraContact,
  deleteTickets,
  isAdminAuthenticated,
  loginAdmin,
  logoutAdmin,
  subscribeStore,
} from '@/lib/portfolioStore';

const INTER = "'Inter', sans-serif";
const PODIUM = "'FSP DEMO - PODIUM Sharp 4.11','Space Grotesk',sans-serif";

function formatTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'V';
}

const CONTACT_TYPES = ['WhatsApp', 'Phone', 'Email', 'Discord', 'Other'];

function ContactTypeIcon({ type }) {
  if (type === 'WhatsApp') return <MessageCircle className="w-3.5 h-3.5" />;
  if (type === 'Phone') return <Phone className="w-3.5 h-3.5" />;
  if (type === 'Email') return <Mail className="w-3.5 h-3.5" />;
  return <Globe className="w-3.5 h-3.5" />;
}

export default function AdminPanel({ onExit }) {
  const [authed, setAuthed] = useState(() => isAdminAuthenticated());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState('messages'); // 'messages' | 'work' | 'reviews' | 'faq'
  const [mobilePane, setMobilePane] = useState('inbox'); // 'inbox' | 'chat' | 'directory' (< lg)
  const [tickets, setTickets] = useState(() => getTickets());
  const [selectedId, setSelectedId] = useState(() => getTickets()[0]?.id || null);
  const [filter, setFilter] = useState('all'); // 'all' | 'online' | 'closed'
  const [search, setSearch] = useState('');
  const [multiMode, setMultiMode] = useState(false);
  const [checkedIds, setCheckedIds] = useState([]);
  const [replyText, setReplyText] = useState('');

  // Right-side directory extra contact form
  const [contactType, setContactType] = useState('WhatsApp');
  const [contactLabel, setContactLabel] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // CMS state
  const [projects, setProjects] = useState(() => getProjects());
  const [testimonials, setTestimonials] = useState(() => getTestimonials());
  const [faqs, setFaqs] = useState(() => getFaqs());

  // CMS editors
  const [editingProject, setEditingProject] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [editingFaq, setEditingFaq] = useState(null);

  const chatEndRef = useRef(null);

  const refreshAll = () => {
    setTickets(getTickets());
    setProjects(getProjects());
    setTestimonials(getTestimonials());
    setFaqs(getFaqs());
  };

  useEffect(() => {
    const unsub = subscribeStore(refreshAll);
    const interval = setInterval(() => {
      setTickets(getTickets());
    }, 4000);
    return () => {
      unsub();
      clearInterval(interval);
    };
  }, []);

  const selectedTicket = tickets.find((t) => t.id === selectedId) || null;

  useEffect(() => {
    if (selectedTicket?.unreadByAdmin) {
      markTicketRead(selectedTicket.id);
    }
  }, [selectedTicket?.id, selectedTicket?.unreadByAdmin]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedTicket?.messages?.length]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const ok = await loginAdmin(email, password);
    if (ok) {
      setAuthed(true);
      setEmail('');
      setPassword('');
      setShowPw(false);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials.');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setAuthed(false);
    setEmail('');
    setPassword('');
    setShowPw(false);
  };

  const filteredTickets = tickets.filter((t) => {
    if (filter === 'online' && t.status !== 'online') return false;
    if (filter === 'closed' && t.status !== 'closed') return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        t.name.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        t.details.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const onlineCount = tickets.filter((t) => t.status === 'online').length;
  const unreadCount = tickets.filter((t) => t.unreadByAdmin).length;

  const toggleChecked = (id) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleDeleteOne = (id) => {
    deleteTickets([id]);
    setCheckedIds((prev) => prev.filter((x) => x !== id));
    if (selectedId === id) {
      const next = tickets.find((t) => t.id !== id);
      setSelectedId(next?.id || null);
    }
    refreshAll();
  };

  const handleDeleteSelected = () => {
    if (!checkedIds.length) return;
    deleteTickets(checkedIds);
    if (checkedIds.includes(selectedId)) {
      const next = tickets.find((t) => !checkedIds.includes(t.id));
      setSelectedId(next?.id || null);
    }
    setCheckedIds([]);
    setMultiMode(false);
    refreshAll();
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!selectedTicket || selectedTicket.status !== 'online' || !replyText.trim()) return;
    sendTicketMessage(selectedTicket.id, 'admin', replyText);
    setReplyText('');
    refreshAll();
  };

  const handleAddContact = (e) => {
    e.preventDefault();
    if (!selectedTicket || !contactValue.trim()) return;
    addExtraContact(selectedTicket.id, {
      type: contactType,
      label: contactLabel.trim() || contactType,
      value: contactValue.trim(),
    });
    setContactLabel('');
    setContactValue('');
    refreshAll();
  };

  const handleCopy = (id, val) => {
    navigator.clipboard.writeText(val);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  /* ══════════ LOGIN SCREEN ══════════ */
  if (!authed) {
    return (
      <div
        style={{
          minHeight: '100svh',
          background: '#09090B',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          fontFamily: INTER,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle monochrome diagonal architectural background */}
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-30%', right: '14%', width: '13%', height: '180%', background: 'rgba(255,255,255,0.025)', transform: 'rotate(34deg)' }} />
          <div style={{ position: 'absolute', top: '-30%', right: '28%', width: '5%', height: '180%', background: 'rgba(255,255,255,0.015)', transform: 'rotate(34deg)' }} />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontFamily: PODIUM,
              fontSize: 'clamp(6rem, 22vw, 17rem)',
              color: 'transparent',
              WebkitTextStroke: '1.5px rgba(255,255,255,0.035)',
              letterSpacing: '0.06em',
              userSelect: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            XOHAN
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            maxWidth: 420,
            background: 'linear-gradient(155deg, rgba(20,20,24,0.92) 0%, rgba(11,11,14,0.96) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '22px',
            padding: '2.25rem 2rem',
            boxShadow: '0 28px 70px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          {/* Top Brand Bar */}
          <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/10">
            <div>
              <div style={{ fontFamily: PODIUM, fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.24em' }}>
                XOHAN
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span style={{ fontSize: '0.62rem', color: '#71717A', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  Restricted Access
                </span>
                <span style={{ width: 22, height: 1, background: 'rgba(255,255,255,0.2)' }} />
              </div>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center">
              <Lock className="w-4 h-4 text-zinc-200" />
            </div>
          </div>

          <h1 style={{ fontFamily: PODIUM, fontSize: '1.55rem', fontWeight: 800, letterSpacing: '-0.01em', textTransform: 'uppercase', marginBottom: '1.4rem' }}>
            Sign In
          </h1>

          <form onSubmit={handleLogin} autoComplete="off" className="flex flex-col gap-4">
            <div>
              <label className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="admin_user_identifier"
                required
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/12 text-white text-sm placeholder:text-zinc-600 outline-none focus:border-white/50 focus:bg-white/[0.06] transition"
              />
            </div>

            <div>
              <label className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  name="admin_access_key"
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-white/[0.04] border border-white/12 text-white text-sm placeholder:text-zinc-600 outline-none focus:border-white/50 focus:bg-white/[0.06] transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white bg-transparent border-0 cursor-pointer"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/25 rounded-xl px-3.5 py-2.5">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 mt-1 rounded-full bg-white text-zinc-950 font-semibold text-xs uppercase tracking-[0.16em] hover:bg-zinc-200 transition cursor-pointer border-0"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white bg-transparent border-0 cursor-pointer transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ══════════ AUTHENTICATED ADMIN DASHBOARD ══════════ */
  const NAV_TABS = [
    { id: 'messages', label: 'Messages', Icon: MessageSquare, badge: unreadCount || onlineCount || null },
    { id: 'work', label: 'Featured Work', Icon: Briefcase, badge: projects.length },
    { id: 'reviews', label: 'Client Voice', Icon: Star, badge: testimonials.length },
    { id: 'faq', label: 'FAQ', Icon: HelpCircle, badge: faqs.length },
  ];

  return (
    <div
      className="min-h-[100svh] md:h-[100svh] md:overflow-hidden flex flex-col bg-[#09090B] text-white"
      style={{
        fontFamily: INTER,
      }}
    >
      {/* Top Mobile/Desktop Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-3.5 border-b border-white/10 bg-[#0D0D10] shrink-0">
        <div className="flex items-center gap-3">
          <span style={{ fontFamily: PODIUM, fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.2em' }}>
            XOHAN
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.18em] text-zinc-400 border border-white/15 rounded-full px-2.5 py-0.5">
            Admin
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Live Website</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/15 bg-transparent text-zinc-400 hover:text-white cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0 md:overflow-hidden">
        {/* Left Navigation Sidebar */}
        <aside className="md:w-56 border-b md:border-b-0 md:border-r border-white/10 bg-[#0C0C0F] p-3 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-y-auto shrink-0">
          {NAV_TABS.map(({ id, label, Icon, badge }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap cursor-pointer border transition ${
                  active
                    ? 'bg-white text-zinc-950 border-white'
                    : 'bg-transparent text-zinc-400 border-transparent hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </span>
                {badge !== null && (
                  <span
                    className={`text-[0.65rem] px-1.5 py-0.5 rounded-full font-semibold ${
                      active ? 'bg-zinc-900 text-white' : 'bg-white/10 text-zinc-300'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 min-h-0 flex flex-col md:overflow-hidden">
          {/* ══════════ TAB 1: MESSAGES (3-PANE MESSENGER + DIRECTORY) ══════════ */}
          {tab === 'messages' && (
            <div className="flex-1 flex flex-col min-h-0">
              {/* Architectural Messages Header */}
              <div className="relative px-5 md:px-7 py-4 border-b border-white/10 bg-[#0B0B0E] flex flex-wrap items-center justify-between gap-3 overflow-hidden">
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '-0.85rem',
                    left: '1.25rem',
                    fontFamily: PODIUM,
                    fontSize: 'clamp(2.8rem, 6vw, 4.25rem)',
                    color: 'transparent',
                    WebkitTextStroke: '1px rgba(255,255,255,0.05)',
                    lineHeight: 0.9,
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}
                >
                  MESSAGES
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                      Live Tickets & Directory
                    </span>
                    <span className="w-7 h-[1px] bg-white/25" />
                  </div>
                  <h2 style={{ fontFamily: PODIUM, fontWeight: 800, fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 0.95 }}>
                    Inbox &amp; <span className="text-zinc-500">Messenger.</span>
                  </h2>
                </div>
                <div className="relative z-10 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[0.68rem] px-3 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {onlineCount} Online
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[0.68rem] px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.04] text-zinc-300 font-medium">
                    {tickets.length} Total
                  </span>
                </div>
              </div>

              <div className="lg:hidden px-4 py-2 border-b border-white/10 bg-[#0A0A0D] flex gap-1.5 shrink-0">
                {[
                  { id: 'inbox', label: `Inbox (${tickets.length})` },
                  { id: 'chat', label: 'Chat' },
                  { id: 'directory', label: 'Directory' },
                ].map((mp) => (
                  <button
                    key={mp.id}
                    type="button"
                    onClick={() => setMobilePane(mp.id)}
                    className={`flex-1 py-1.5 rounded-full text-[0.68rem] font-semibold uppercase tracking-wider cursor-pointer border transition ${
                      mobilePane === mp.id
                        ? 'bg-white text-zinc-950 border-white'
                        : 'bg-white/[0.03] text-zinc-400 border-white/10'
                    }`}
                  >
                    {mp.label}
                  </button>
                ))}
              </div>

              <div className="flex-1 grid grid-cols-1 lg:grid-cols-[310px_1fr_310px] min-h-0">
              {/* Pane 1: Visitors / Chats List */}
              <div className={`${mobilePane === 'inbox' ? 'flex' : 'hidden'} lg:flex border-b lg:border-b-0 lg:border-r border-white/10 flex-col min-h-[320px] lg:min-h-0 bg-[#0A0A0D]/90`}>
                <div className="p-3.5 border-b border-white/10 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      Conversations
                    </span>
                    <div className="flex items-center gap-1.5">
                      {multiMode && checkedIds.length > 0 && (
                        <button
                          type="button"
                          onClick={handleDeleteSelected}
                          className="inline-flex items-center gap-1 text-[0.68rem] px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Delete ({checkedIds.length})
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setMultiMode((v) => !v);
                          setCheckedIds([]);
                        }}
                        className="text-[0.68rem] px-3 py-1 rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10 cursor-pointer"
                      >
                        {multiMode ? 'Cancel' : 'Select'}
                      </button>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, email, details..."
                    className="w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white outline-none focus:border-white/35"
                  />

                  <div className="flex gap-1.5">
                    {['all', 'online', 'closed'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFilter(f)}
                        className={`flex-1 py-1.5 rounded-full text-[0.65rem] uppercase tracking-wider font-semibold cursor-pointer border transition ${
                          filter === f
                            ? 'bg-white text-zinc-950 border-white'
                            : 'bg-white/[0.02] text-zinc-400 border-white/10 hover:text-white'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-white/5">
                  {filteredTickets.length === 0 ? (
                    <div className="p-6 text-center text-xs text-zinc-500">
                      No visitor messages yet. When someone submits the Get in Touch form, they appear here live.
                    </div>
                  ) : (
                    filteredTickets.map((t) => {
                      const isSel = selectedTicket?.id === t.id;
                      const isChecked = checkedIds.includes(t.id);
                      const lastMsg = t.messages?.[t.messages.length - 1];
                      return (
                        <div
                          key={t.id}
                          onClick={() => {
                            if (multiMode) {
                              toggleChecked(t.id);
                            } else {
                              setSelectedId(t.id);
                              setMobilePane('chat');
                            }
                          }}
                          className={`p-3 cursor-pointer transition flex items-start gap-2.5 ${
                            isSel ? 'bg-white/10' : 'hover:bg-white/[0.04]'
                          }`}
                        >
                          {multiMode && (
                            <span className="mt-0.5 text-zinc-300 shrink-0">
                              {isChecked ? <CheckSquare className="w-4 h-4 text-white" /> : <Square className="w-4 h-4 text-zinc-500" />}
                            </span>
                          )}
                          <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[0.68rem] font-bold shrink-0">
                            {getInitials(t.name)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-xs font-semibold text-white truncate">{t.name}</span>
                              <span
                                className={`inline-flex items-center gap-1 text-[0.6rem] uppercase font-semibold px-1.5 py-0.5 rounded-full shrink-0 ${
                                  t.status === 'online'
                                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                    : 'bg-zinc-800 text-zinc-400 border border-white/10'
                                }`}
                              >
                                {t.status === 'online' ? 'Online' : 'Closed'}
                              </span>
                            </div>
                            <div className="text-[0.72rem] text-zinc-400 truncate mt-0.5">
                              {lastMsg?.text || t.details}
                            </div>
                            <div className="text-[0.62rem] text-zinc-500 mt-1">{formatTime(t.createdAt)}</div>
                          </div>
                          {!multiMode && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteOne(t.id);
                              }}
                              aria-label={`Delete chat with ${t.name}`}
                              className="p-1 text-zinc-500 hover:text-red-400 bg-transparent border-0 cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Pane 2: Active Chat Thread */}
              <div className={`${mobilePane === 'chat' ? 'flex' : 'hidden'} lg:flex border-b lg:border-b-0 lg:border-r border-white/10 flex-col min-h-[420px] lg:min-h-0 bg-[#09090B] relative overflow-hidden`}>
                {!selectedTicket ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-12 h-12 rounded-2xl border border-white/12 bg-white/[0.04] flex items-center justify-center mb-4">
                      <MessageSquare className="w-5 h-5 text-zinc-300" />
                    </div>
                    <div style={{ fontFamily: PODIUM, fontSize: '1.15rem', letterSpacing: '0.03em', textTransform: 'uppercase' }} className="text-white">
                      Select a Conversation
                    </div>
                    <p className="text-xs text-zinc-500 max-w-xs mt-1.5 leading-relaxed">
                      Live visitors stay connected while your website is open. Once they close the page, the chat locks automatically while saving their contact info.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Chat Header */}
                    <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2 bg-[#0D0D10]">
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={() => setMobilePane('inbox')}
                          aria-label="Back to inbox"
                          className="lg:hidden w-8 h-8 rounded-full border border-white/15 bg-white/5 text-zinc-200 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>
                        <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-white truncate">{selectedTicket.name}</span>
                          {selectedTicket.status === 'online' ? (
                            <span className="inline-flex items-center gap-1 text-[0.65rem] text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                              <Wifi className="w-3 h-3" /> Live Connected
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[0.65rem] text-zinc-400 bg-zinc-800 border border-white/10 px-2 py-0.5 rounded-full">
                              <WifiOff className="w-3 h-3" /> Session Closed
                            </span>
                          )}
                        </div>
                        <div className="text-[0.72rem] text-zinc-400 truncate">{selectedTicket.email}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteOne(selectedTicket.id)}
                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:text-red-400 hover:border-red-500/30 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>

                    {/* Initial Project Brief Banner */}
                    <div className="px-4 py-2.5 bg-white/[0.03] border-b border-white/10 text-xs">
                      <span className="text-[0.62rem] uppercase tracking-widest text-zinc-500 block mb-0.5">
                        Submitted Project Details
                      </span>
                      <p className="text-zinc-200 m-0 leading-relaxed">{selectedTicket.details}</p>
                    </div>

                    {/* Message Stream */}
                    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
                      {(selectedTicket.messages || []).map((m) => {
                        const isAdmin = m.sender === 'admin';
                        return (
                          <div key={m.id} className={`flex flex-col ${isAdmin ? 'items-end' : 'items-start'}`}>
                            <div
                              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                                isAdmin
                                  ? 'bg-white text-zinc-950 rounded-br-sm'
                                  : 'bg-white/10 text-zinc-100 border border-white/10 rounded-bl-sm'
                              }`}
                            >
                              {m.text}
                            </div>
                            <span className="text-[0.6rem] text-zinc-500 mt-1 px-1">
                              {isAdmin ? 'You' : selectedTicket.name} · {formatTime(m.ts)}
                            </span>
                          </div>
                        );
                      })}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Reply Input OR Closed Lock Banner */}
                    {selectedTicket.status === 'online' ? (
                      <form onSubmit={handleSendReply} className="p-3 border-t border-white/10 flex items-center gap-2 bg-[#0D0D10]">
                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`Reply live to ${selectedTicket.name}...`}
                          className="flex-1 px-3.5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                        />
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-zinc-950 text-xs font-semibold cursor-pointer border-0 hover:bg-zinc-200"
                        >
                          <Send className="w-3.5 h-3.5" /> Send
                        </button>
                      </form>
                    ) : (
                      <div className="px-4 py-3 border-t border-white/10 bg-zinc-950 text-center text-xs text-zinc-400">
                        <Lock className="w-3.5 h-3.5 inline-block mr-1.5 -mt-0.5 text-zinc-500" />
                        Connection lost — visitor closed the website. Messaging is permanently disabled for this ticket.
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Pane 3: Visitor Contact Directory (Admin-Only Editable) */}
              <div className={`${mobilePane === 'directory' ? 'flex' : 'hidden'} lg:flex flex-col bg-[#0A0A0D] overflow-y-auto p-4`}>
                {!selectedTicket ? (
                  <div className="text-xs text-zinc-500 text-center my-auto">
                    Visitor profile & contact directory appears here.
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {/* Gorgeous Profile Card */}
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/12">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-white text-zinc-950 font-bold text-sm flex items-center justify-center shrink-0">
                          {getInitials(selectedTicket.name)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-white truncate">{selectedTicket.name}</div>
                          <div className="text-[0.7rem] text-zinc-400">
                            {selectedTicket.status === 'online' ? 'Active Now' : `Closed ${formatTime(selectedTicket.closedAt)}`}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
                        <div className="min-w-0">
                          <div className="text-[0.6rem] uppercase tracking-widest text-zinc-500">Primary Email</div>
                          <div className="text-xs text-white truncate">{selectedTicket.email}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('primary-email', selectedTicket.email)}
                          className="w-7 h-7 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-zinc-300 cursor-pointer shrink-0"
                          aria-label="Copy primary email"
                        >
                          {copiedId === 'primary-email' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                    </div>

                    {/* Saved Additional Contact Details */}
                    <div>
                      <div className="text-[0.66rem] uppercase tracking-widest text-zinc-400 font-semibold mb-2">
                        Saved Directory Details
                      </div>
                      <div className="flex flex-col gap-2">
                        {(selectedTicket.extraContacts || []).length === 0 ? (
                          <div className="text-xs text-zinc-500 p-3 rounded-xl border border-dashed border-white/10">
                            No extra contact details saved yet. Add WhatsApp, phone, Discord, or secondary email below.
                          </div>
                        ) : (
                          selectedTicket.extraContacts.map((c) => (
                            <div
                              key={c.id}
                              className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/[0.04] border border-white/10"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white shrink-0">
                                  <ContactTypeIcon type={c.type} />
                                </span>
                                <div className="min-w-0">
                                  <div className="text-[0.62rem] uppercase tracking-wider text-zinc-400">{c.label}</div>
                                  <div className="text-xs text-white truncate">{c.value}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleCopy(c.id, c.value)}
                                  className="p-1 text-zinc-400 hover:text-white bg-transparent border-0 cursor-pointer"
                                  aria-label={`Copy ${c.label}`}
                                >
                                  {copiedId === c.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    removeExtraContact(selectedTicket.id, c.id);
                                    refreshAll();
                                  }}
                                  className="p-1 text-zinc-500 hover:text-red-400 bg-transparent border-0 cursor-pointer"
                                  aria-label={`Remove ${c.label}`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Admin-Only Form: Add More Contact Info */}
                    <form onSubmit={handleAddContact} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col gap-2.5">
                      <div className="text-[0.68rem] uppercase tracking-widest text-zinc-300 font-semibold flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" /> Add Contact Info
                      </div>

                      <select
                        value={contactType}
                        onChange={(e) => setContactType(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-[#141418] border border-white/15 text-xs text-white outline-none"
                      >
                        {CONTACT_TYPES.map((ct) => (
                          <option key={ct} value={ct}>
                            {ct}
                          </option>
                        ))}
                      </select>

                      <input
                        type="text"
                        value={contactLabel}
                        onChange={(e) => setContactLabel(e.target.value)}
                        placeholder={`Label (optional, e.g. ${contactType})`}
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-white outline-none"
                      />

                      <input
                        type="text"
                        required
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                        placeholder={
                          contactType === 'WhatsApp'
                            ? '+880 1XXX-XXXXXX'
                            : contactType === 'Discord'
                              ? 'username#0000'
                              : 'Enter contact value...'
                        }
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-white outline-none"
                      />

                      <button
                        type="submit"
                        className="w-full py-2 rounded-full bg-white text-zinc-950 text-xs font-semibold cursor-pointer border-0 hover:bg-zinc-200 inline-flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" /> Save to Directory
                      </button>
                    </form>
                  </div>
                )}
              </div>
              </div>
            </div>
          )}

          {/* ══════════ TAB 2: FEATURED WORK EDITOR ══════════ */}
          {tab === 'work' && (
            <div className="flex-1 overflow-y-auto p-5 md:p-8 relative">
              <div className="max-w-5xl w-full mx-auto relative">
                {/* Architectural Header */}
                <div className="relative flex flex-wrap items-end justify-between gap-4 mb-7 pb-5 border-b border-white/10">
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '-1.1rem',
                      left: '-0.25rem',
                      fontFamily: PODIUM,
                      fontSize: 'clamp(3.2rem, 8vw, 5.5rem)',
                      color: 'transparent',
                      WebkitTextStroke: '1px rgba(255,255,255,0.06)',
                      lineHeight: 0.9,
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  >
                    WORK
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                        Portfolio Manager
                      </span>
                      <span className="w-8 h-[1px] bg-white/25" />
                    </div>
                    <h2 style={{ fontFamily: PODIUM, fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 0.95 }}>
                      Featured <span className="text-zinc-500">Work.</span>
                    </h2>
                  </div>
                  <div className="flex gap-2 relative z-10">
                    <button
                      type="button"
                      onClick={() => {
                        const next = saveProjects(DEFAULT_PROJECTS);
                        setProjects(next);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:bg-white/10 cursor-pointer transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingProject({
                          id: Date.now(),
                          title: '',
                          tag: '',
                          desc: '',
                          metrics: [''],
                          year: String(new Date().getFullYear()),
                          redirectType: 'contact',
                          redirectUrl: '',
                          isNew: true,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-full bg-white text-zinc-950 font-semibold cursor-pointer border-0 hover:bg-zinc-200 transition"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Project
                    </button>
                  </div>
                </div>

                {editingProject && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const clean = {
                        id: editingProject.id,
                        title: editingProject.title.trim(),
                        tag: editingProject.tag.trim(),
                        desc: editingProject.desc.trim(),
                        metrics: editingProject.metrics.map((m) => m.trim()).filter(Boolean),
                        year: editingProject.year.trim() || String(new Date().getFullYear()),
                        redirectType: editingProject.redirectType || 'contact',
                        redirectUrl: editingProject.redirectType === 'external' ? (editingProject.redirectUrl || '').trim() : '',
                      };
                      const updated = editingProject.isNew
                        ? [...projects, clean]
                        : projects.map((p) => (p.id === clean.id ? clean : p));
                      setProjects(saveProjects(updated));
                      setEditingProject(null);
                    }}
                    className="mb-7 p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/15 flex flex-col gap-3.5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        required
                        placeholder="Project Title"
                        value={editingProject.title}
                        onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                      />
                      <input
                        required
                        placeholder="Category Tag (e.g. UI/UX · SaaS)"
                        value={editingProject.tag}
                        onChange={(e) => setEditingProject({ ...editingProject, tag: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                      />
                      <input
                        required
                        placeholder="Year"
                        value={editingProject.year}
                        onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                      />
                    </div>
                    <textarea
                      required
                      rows={2}
                      placeholder="Project Description"
                      value={editingProject.desc}
                      onChange={(e) => setEditingProject({ ...editingProject, desc: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                    />
                    <input
                      placeholder="Metrics / Highlights (comma separated, e.g. Figma System, Dark Mode)"
                      value={(editingProject.metrics || []).join(', ')}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, metrics: e.target.value.split(',') })
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                    />

                    {/* Redirect Destination Selector */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block text-[0.62rem] uppercase tracking-widest text-zinc-400 mb-1.5">
                          Card Redirect Action
                        </label>
                        <select
                          value={editingProject.redirectType || 'contact'}
                          onChange={(e) => setEditingProject({ ...editingProject, redirectType: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#141418] border border-white/15 text-xs text-white outline-none"
                        >
                          <option value="contact">Scroll to Get in Touch (#contact)</option>
                          <option value="external">Open Custom Link (New Tab)</option>
                          <option value="none">No Redirect</option>
                        </select>
                      </div>
                      {editingProject.redirectType === 'external' && (
                        <div>
                          <label className="block text-[0.62rem] uppercase tracking-widest text-zinc-400 mb-1.5">
                            External URL
                          </label>
                          <input
                            type="url"
                            required
                            placeholder="https://..."
                            value={editingProject.redirectUrl || ''}
                            onChange={(e) => setEditingProject({ ...editingProject, redirectUrl: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingProject(null)}
                        className="px-4 py-1.5 rounded-full border border-white/15 bg-transparent text-xs text-zinc-300 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-1.5 rounded-full bg-white text-zinc-950 text-xs font-semibold border-0 cursor-pointer hover:bg-zinc-200"
                      >
                        Save Project
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((p) => {
                    const rType = p.redirectType || 'contact';
                    return (
                      <div
                        key={p.id}
                        className="rounded-2xl bg-white/[0.03] border border-white/12 overflow-hidden flex flex-col justify-between hover:border-white/25 transition"
                      >
                        {/* Website-style Header */}
                        <div className="relative p-5 border-b border-white/10 overflow-hidden">
                          <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/30" />
                          <div
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              bottom: '-0.8rem',
                              right: '1rem',
                              fontFamily: PODIUM,
                              fontSize: '4.25rem',
                              lineHeight: 1,
                              color: 'transparent',
                              WebkitTextStroke: '1px rgba(255,255,255,0.1)',
                              pointerEvents: 'none',
                              userSelect: 'none',
                            }}
                          >
                            {p.num}
                          </div>
                          <div className="flex items-center justify-between gap-2 mb-2 relative z-10">
                            <span className="inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-zinc-400 font-semibold">
                              <span className="w-3 h-[1.5px] bg-zinc-500 inline-block" />
                              {p.tag}
                            </span>
                            <span className="text-[0.62rem] text-zinc-500 font-medium">{p.year}</span>
                          </div>
                          <div style={{ fontFamily: PODIUM, fontSize: '1.25rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' }} className="text-white relative z-10">
                            {p.title}
                          </div>
                        </div>

                        {/* Body + Metrics + Redirect Indicator */}
                        <div className="p-5 flex flex-col gap-3.5 flex-1 justify-between">
                          <div className="flex flex-col gap-3">
                            <p className="text-xs text-zinc-300 leading-relaxed m-0">{p.desc}</p>
                            {p.metrics?.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {p.metrics.map((m) => (
                                  <span
                                    key={m}
                                    className="text-[0.65rem] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300"
                                  >
                                    {m}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                            <span className="inline-flex items-center gap-1.5 text-[0.66rem] text-zinc-400 truncate">
                              {rType === 'external' && p.redirectUrl ? (
                                <>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-white shrink-0" />
                                  <span className="truncate max-w-[180px] text-zinc-300">{p.redirectUrl}</span>
                                </>
                              ) : rType === 'none' ? (
                                <span className="text-zinc-500">No redirect</span>
                              ) : (
                                <>
                                  <Link2 className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                                  <span>Redirects to Contact</span>
                                </>
                              )}
                            </span>

                            <div className="flex gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingProject({
                                    ...p,
                                    metrics: p.metrics || [''],
                                    redirectType: p.redirectType || 'contact',
                                    redirectUrl: p.redirectUrl || '',
                                    isNew: false,
                                  })
                                }
                                className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 cursor-pointer"
                              >
                                <Edit3 className="w-3 h-3" /> Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setProjects(saveProjects(projects.filter((x) => x.id !== p.id)))}
                                className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-red-500/25 bg-red-500/10 text-red-300 hover:bg-red-500/20 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" /> Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ══════════ TAB 3: CLIENT VOICE (REVIEWS + RATINGS) EDITOR ══════════ */}
          {tab === 'reviews' && (
            <div className="flex-1 overflow-y-auto p-5 md:p-8 relative">
              <div className="max-w-5xl w-full mx-auto relative">
                {/* Architectural Header */}
                <div className="relative flex flex-wrap items-end justify-between gap-4 mb-7 pb-5 border-b border-white/10">
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '-1.1rem',
                      left: '-0.25rem',
                      fontFamily: PODIUM,
                      fontSize: 'clamp(3.2rem, 8vw, 5.5rem)',
                      color: 'transparent',
                      WebkitTextStroke: '1px rgba(255,255,255,0.06)',
                      lineHeight: 0.9,
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  >
                    WORDS
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                        Testimonials Manager
                      </span>
                      <span className="w-8 h-[1px] bg-white/25" />
                    </div>
                    <h2 style={{ fontFamily: PODIUM, fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 0.95 }}>
                      Client <span className="text-zinc-500">Voice.</span>
                    </h2>
                  </div>
                  <div className="flex gap-2 relative z-10">
                    <button
                      type="button"
                      onClick={() => setTestimonials(saveTestimonials(DEFAULT_TESTIMONIALS))}
                      className="inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:bg-white/10 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingReview({
                          id: `t_${Date.now()}`,
                          name: '',
                          role: '',
                          initials: '',
                          rating: 5,
                          text: '',
                          detail: '',
                          isNew: true,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-full bg-white text-zinc-950 font-semibold cursor-pointer border-0 hover:bg-zinc-200"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Review
                    </button>
                  </div>
                </div>

                {editingReview && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const clean = {
                        id: editingReview.id,
                        name: editingReview.name.trim(),
                        role: editingReview.role.trim(),
                        initials: editingReview.initials.trim() || getInitials(editingReview.name),
                        rating: Number(editingReview.rating) || 5,
                        text: editingReview.text.trim(),
                        detail: editingReview.detail.trim(),
                      };
                      const updated = editingReview.isNew
                        ? [...testimonials, clean]
                        : testimonials.map((r) => (r.id === clean.id || r.name === editingReview._origName ? clean : r));
                      setTestimonials(saveTestimonials(updated));
                      setEditingReview(null);
                    }}
                    className="mb-7 p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/15 flex flex-col gap-3.5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        required
                        placeholder="Client Name"
                        value={editingReview.name}
                        onChange={(e) => setEditingReview({ ...editingReview, name: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                      />
                      <input
                        required
                        placeholder="Role / Title"
                        value={editingReview.role}
                        onChange={(e) => setEditingReview({ ...editingReview, role: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                      />
                      <input
                        required
                        placeholder="Project Detail (e.g. SaaS · UI/UX)"
                        value={editingReview.detail}
                        onChange={(e) => setEditingReview({ ...editingReview, detail: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                      />
                    </div>

                    {/* Interactive 1–5 Star Rating Picker */}
                    <div className="flex items-center justify-between flex-wrap gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="text-[0.65rem] uppercase tracking-[0.18em] text-zinc-400 font-semibold">
                        Client Star Rating
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((n) => {
                          const active = n <= (editingReview.rating || 5);
                          return (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setEditingReview({ ...editingReview, rating: n })}
                              aria-label={`${n} star${n > 1 ? 's' : ''}`}
                              className="p-1 bg-transparent border-0 cursor-pointer transition-transform hover:scale-110"
                            >
                              <Star
                                className="w-4 h-4"
                                style={{
                                  fill: active ? '#FFFFFF' : 'transparent',
                                  color: active ? '#FFFFFF' : '#52525B',
                                }}
                              />
                            </button>
                          );
                        })}
                        <span className="text-xs font-semibold text-white ml-2">
                          {editingReview.rating || 5}.0 / 5.0
                        </span>
                      </div>
                    </div>

                    <textarea
                      required
                      rows={3}
                      placeholder="Client quote..."
                      value={editingReview.text}
                      onChange={(e) => setEditingReview({ ...editingReview, text: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingReview(null)}
                        className="px-4 py-1.5 rounded-full border border-white/15 bg-transparent text-xs text-zinc-300 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-1.5 rounded-full bg-white text-zinc-950 text-xs font-semibold border-0 cursor-pointer hover:bg-zinc-200"
                      >
                        Save Review
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {testimonials.map((r) => {
                    const stars = r.rating || 5;
                    return (
                      <div
                        key={r.id || r.name}
                        className="relative p-5 rounded-2xl bg-white/[0.03] border border-white/12 flex flex-col justify-between gap-4 overflow-hidden hover:border-white/25 transition"
                      >
                        <div
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            top: '-1.5rem',
                            right: '1rem',
                            fontFamily: PODIUM,
                            fontSize: '7rem',
                            color: 'transparent',
                            WebkitTextStroke: '1px rgba(255,255,255,0.05)',
                            lineHeight: 1,
                            pointerEvents: 'none',
                            userSelect: 'none',
                          }}
                        >
                          &ldquo;
                        </div>

                        <div className="relative z-10 flex flex-col gap-3">
                          <div className="flex items-center justify-between">
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  style={{
                                    width: 13,
                                    height: 13,
                                    fill: i < stars ? '#FFFFFF' : 'transparent',
                                    color: i < stars ? '#FFFFFF' : '#52525B',
                                  }}
                                />
                              ))}
                            </div>
                            <span className="text-[0.65rem] font-semibold text-zinc-400">{stars}.0</span>
                          </div>

                          <p style={{ fontFamily: PODIUM, fontSize: '0.96rem', lineHeight: 1.5, color: 'rgba(255,255,255,0.92)' }} className="m-0">
                            &ldquo;{r.text}&rdquo;
                          </p>
                        </div>

                        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-9 h-9 rounded-lg border border-white/18 bg-white/[0.06] flex items-center justify-center text-[0.68rem] font-bold text-white shrink-0">
                              {r.initials || getInitials(r.name)}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-white truncate">{r.name}</div>
                              <div className="text-[0.68rem] text-zinc-400 truncate">{r.role} · {r.detail}</div>
                            </div>
                          </div>

                          <div className="flex gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setEditingReview({ ...r, rating: r.rating || 5, _origName: r.name, isNew: false })}
                              className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-white/15 bg-white/5 text-zinc-200 cursor-pointer"
                            >
                              <Edit3 className="w-3 h-3" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setTestimonials(
                                  saveTestimonials(
                                    testimonials.filter((x) => (r.id ? x.id !== r.id : x.name !== r.name))
                                  )
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-red-500/25 bg-red-500/10 text-red-300 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" /> Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ══════════ TAB 4: FAQ EDITOR ══════════ */}
          {tab === 'faq' && (
            <div className="flex-1 overflow-y-auto p-5 md:p-8 relative">
              <div className="max-w-5xl w-full mx-auto relative">
                <div className="relative flex flex-wrap items-end justify-between gap-4 mb-7 pb-5 border-b border-white/10">
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '-1.1rem',
                      left: '-0.25rem',
                      fontFamily: PODIUM,
                      fontSize: 'clamp(3.2rem, 8vw, 5.5rem)',
                      color: 'transparent',
                      WebkitTextStroke: '1px rgba(255,255,255,0.06)',
                      lineHeight: 0.9,
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  >
                    FAQ
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                        Questions Manager
                      </span>
                      <span className="w-8 h-[1px] bg-white/25" />
                    </div>
                    <h2 style={{ fontFamily: PODIUM, fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 0.95 }}>
                      Common <span className="text-zinc-500">Questions.</span>
                    </h2>
                  </div>
                  <div className="flex gap-2 relative z-10">
                    <button
                      type="button"
                      onClick={() => setFaqs(saveFaqs(DEFAULT_FAQS))}
                      className="inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingFaq({
                          id: `faq_${Date.now()}`,
                          iconName: 'Layers',
                          q: '',
                          a: '',
                          isNew: true,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-full bg-white text-zinc-950 font-semibold cursor-pointer border-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add FAQ
                    </button>
                  </div>
                </div>

              {editingFaq && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const clean = {
                      id: editingFaq.id,
                      iconName: editingFaq.iconName || 'Layers',
                      q: editingFaq.q.trim(),
                      a: editingFaq.a.trim(),
                    };
                    const updated = editingFaq.isNew
                      ? [...faqs, clean]
                      : faqs.map((f) => (f.id === clean.id ? clean : f));
                    setFaqs(saveFaqs(updated));
                    setEditingFaq(null);
                  }}
                  className="mb-7 p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/15 flex flex-col gap-3.5"
                >
                  <input
                    required
                    placeholder="Question"
                    value={editingFaq.q}
                    onChange={(e) => setEditingFaq({ ...editingFaq, q: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Answer"
                    value={editingFaq.a}
                    onChange={(e) => setEditingFaq({ ...editingFaq, a: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/45"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingFaq(null)}
                      className="px-4 py-1.5 rounded-full border border-white/15 bg-transparent text-xs text-zinc-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-1.5 rounded-full bg-white text-zinc-950 text-xs font-semibold border-0 cursor-pointer hover:bg-zinc-200"
                    >
                      Save FAQ
                    </button>
                  </div>
                </form>
              )}

              <div className="flex flex-col gap-3">
                {faqs.map((f, idx) => (
                  <div
                    key={f.id}
                    className="relative p-5 rounded-2xl bg-white/[0.03] border border-white/12 flex flex-col gap-2.5 hover:border-white/25 transition overflow-hidden"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/12 flex items-center justify-center text-[0.68rem] font-bold text-zinc-300 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="w-[1px] h-5 bg-white/12 shrink-0 hidden sm:block" />
                        <div className="text-sm font-semibold text-white leading-snug">{f.q}</div>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingFaq({ ...f, isNew: false })}
                          className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setFaqs(saveFaqs(faqs.filter((x) => x.id !== f.id)))}
                          className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-red-500/25 bg-red-500/10 text-red-300 hover:bg-red-500/20 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed pl-0 sm:pl-[3.25rem] m-0">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
