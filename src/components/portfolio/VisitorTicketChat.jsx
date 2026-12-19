import { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, Minimize2, Maximize2, Wifi, WifiOff } from 'lucide-react';
import {
  getTicketById,
  getCurrentTabTicketId,
  heartbeatTicket,
  closeTicket,
  sendTicketMessage,
  subscribeStore,
} from '@/lib/portfolioStore';

const INTER = "'Inter', sans-serif";

export default function VisitorTicketChat({ ticketId, onTicketClosed }) {
  const [ticket, setTicket] = useState(() => getTicketById(ticketId || getCurrentTabTicketId()));
  const [minimized, setMinimized] = useState(false);
  const [text, setText] = useState('');
  const endRef = useRef(null);

  const activeId = ticketId || ticket?.id;

  useEffect(() => {
    if (!activeId) return;
    setTicket(getTicketById(activeId));

    const unsub = subscribeStore(() => {
      const latest = getTicketById(activeId);
      setTicket(latest);
      if (latest && latest.status !== 'online') {
        onTicketClosed?.();
      }
    });

    const hb = setInterval(() => {
      heartbeatTicket(activeId);
    }, 5000);

    const handleClose = () => {
      closeTicket(activeId);
    };

    window.addEventListener('beforeunload', handleClose);
    window.addEventListener('pagehide', handleClose);

    return () => {
      unsub();
      clearInterval(hb);
      window.removeEventListener('beforeunload', handleClose);
      window.removeEventListener('pagehide', handleClose);
    };
  }, [activeId, onTicketClosed]);

  useEffect(() => {
    if (!minimized) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [ticket?.messages?.length, minimized]);

  if (!ticket) return null;

  const isOnline = ticket.status === 'online';

  const handleSend = (e) => {
    e.preventDefault();
    if (!isOnline || !text.trim()) return;
    sendTicketMessage(ticket.id, 'visitor', text);
    setText('');
    setTicket(getTicketById(ticket.id));
  };

  const handleEndSession = () => {
    closeTicket(ticket.id);
    setTicket(null);
    onTicketClosed?.();
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        style={{
          position: 'fixed',
          bottom: '1.25rem',
          right: '1.25rem',
          zIndex: 45,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.7rem 1.15rem',
          borderRadius: '9999px',
          background: '#09090B',
          color: '#FFFFFF',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 12px 32px rgba(0,0,0,0.28)',
          cursor: 'pointer',
          fontFamily: INTER,
          fontSize: '0.78rem',
          fontWeight: 600,
        }}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <MessageSquare className="w-4 h-4" />
        <span>Live Ticket ({ticket.messages?.length || 1})</span>
        <Maximize2 className="w-3.5 h-3.5 opacity-70" />
      </button>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1rem',
        right: '1rem',
        zIndex: 45,
        width: 'min(360px, calc(100vw - 2rem))',
        maxHeight: '72svh',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '18px',
        background: '#09090B',
        color: '#FFFFFF',
        border: '1px solid rgba(255,255,255,0.16)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.42)',
        overflow: 'hidden',
        fontFamily: INTER,
      }}
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/10 bg-[#111114] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold tracking-wide uppercase">XOHAN Live Chat</span>
            {isOnline ? (
              <span className="inline-flex items-center gap-1 text-[0.62rem] text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                <Wifi className="w-2.5 h-2.5" /> Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[0.62rem] text-zinc-400 bg-zinc-800 border border-white/10 px-2 py-0.5 rounded-full">
                <WifiOff className="w-2.5 h-2.5" /> Closed
              </span>
            )}
          </div>
          <div className="text-[0.65rem] text-zinc-400 truncate mt-0.5">
            Keep this page open to stay connected
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize chat"
            className="p-1.5 rounded-full text-zinc-400 hover:text-white bg-transparent border-0 cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleEndSession}
            aria-label="End chat session"
            title="End session"
            className="p-1.5 rounded-full text-zinc-400 hover:text-red-400 bg-transparent border-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3.5 flex flex-col gap-2.5 min-h-[220px]">
        {(ticket.messages || []).map((m) => {
          const isVisitor = m.sender === 'visitor';
          return (
            <div key={m.id} className={`flex flex-col ${isVisitor ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                  isVisitor
                    ? 'bg-white text-zinc-950 rounded-br-sm'
                    : 'bg-white/10 text-zinc-100 border border-white/10 rounded-bl-sm'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[0.58rem] text-zinc-500 mt-0.5 px-1">
                {isVisitor ? 'You' : 'XOHAN'}
              </span>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input or Closed notice */}
      {isOnline ? (
        <form onSubmit={handleSend} className="p-2.5 border-t border-white/10 flex items-center gap-2 bg-[#111114]">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Message XOHAN..."
            className="flex-1 px-3 py-2 rounded-full bg-white/5 border border-white/15 text-xs text-white outline-none focus:border-white/40"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-8 h-8 rounded-full bg-white text-zinc-950 flex items-center justify-center border-0 cursor-pointer shrink-0 hover:bg-zinc-200"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      ) : (
        <div className="p-3 border-t border-white/10 bg-zinc-950 text-center text-[0.7rem] text-zinc-400">
          This chat session has been closed.
        </div>
      )}
    </div>
  );
}
