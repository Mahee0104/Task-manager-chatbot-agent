import { useState, useEffect, useRef } from 'react';
import { Send, Bot, Sparkles } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { chatAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: 6, padding: '14px 18px', alignItems: 'center' }}>
      {[0,1,2].map(i => (
        <div key={i} className="pulse-dot" style={{
          width: 7, height: 7, borderRadius: '50%',
          background: 'var(--accent)', animationDelay: `${i * 0.2}s`,
        }} />
      ))}
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className="msg-enter" style={{
      display: 'flex', flexDirection: isUser ? 'row-reverse' : 'row',
      gap: 12, marginBottom: 20, alignItems: 'flex-start',
    }}>
      {/* Avatar */}
      {!isUser && (
        <div style={{
          width: 32, height: 32, borderRadius: 10, flexShrink: 0,
          background: 'var(--accent-dim)', border: '1px solid var(--border-glow)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Bot size={16} color="var(--accent)" />
        </div>
      )}

      {/* Bubble */}
      <div style={{
        maxWidth: '70%',
        background: isUser
          ? 'linear-gradient(135deg, var(--accent), #7dd3fc)'
          : 'var(--bg-card)',
        border: isUser ? 'none' : '1px solid var(--border)',
        borderRadius: isUser ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
        padding: '12px 16px',
        color: isUser ? '#080c14' : 'var(--text-primary)',
        fontSize: 14,
        lineHeight: 1.6,
        fontWeight: isUser ? 500 : 400,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}>
        {msg.content}
      </div>
    </div>
  );
}

const SUGGESTIONS = [
  'Add task: Review project proposal',
  'What tasks do I have pending?',
  'Help me plan for my exam tomorrow',
  'Mark my latest task as completed',
];

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const { user } = useAuth();

  // Load chat history
  useEffect(() => {
    chatAPI.history().then(res => {
      const history = res.data.map(item => ([
        { role: 'user', content: item.user_message, id: `u-${item.id}` },
        { role: 'bot', content: item.bot_response, id: `b-${item.id}` },
      ])).flat();
      setMessages(history);
      setHistoryLoaded(true);
    }).catch(() => setHistoryLoaded(true));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const content = (text || input).trim();
    if (!content || loading) return;
    setInput('');

    const userMsg = { role: 'user', content, id: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await chatAPI.send(content);
      const botMsg = { role: 'bot', content: res.data.reply, id: Date.now() + 1 };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', content: 'Sorry, something went wrong. Please try again.', id: Date.now() + 1 }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKey = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const isEmpty = messages.length === 0 && historyLoaded;

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg-base)' }}>
        {/* Header */}
        <div style={{
          padding: '16px 28px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'rgba(13,19,32,0.6)', backdropFilter: 'blur(12px)',
        }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)' }} className="pulse-dot" />
          <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 15 }}>TaskBot AI</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 4 }}>— powered by LLaMA 3.3</span>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px 28px 0' }}>
          {isEmpty ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center' }}>
              <div style={{
                width: 72, height: 72, borderRadius: 20, marginBottom: 24,
                background: 'var(--accent-dim)', border: '1px solid var(--border-glow)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }} className="glow-accent">
                <Sparkles size={32} color="var(--accent)" />
              </div>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 22, marginBottom: 10 }}>
                Hi {user?.name?.split(' ')[0] || 'there'} 👋
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, maxWidth: 400, lineHeight: 1.6, marginBottom: 36 }}>
                I'm your AI task assistant. I can help you manage tasks, plan your schedule, and answer questions.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', maxWidth: 560 }}>
                {SUGGESTIONS.map(s => (
                  <button key={s} onClick={() => sendMessage(s)} style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: 20, padding: '9px 16px', color: 'var(--text-secondary)',
                    fontSize: 13, cursor: 'pointer', transition: 'all 0.15s',
                    fontFamily: 'DM Sans',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-glow)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map(msg => <Message key={msg.id} msg={msg} />)}
              {loading && (
                <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                    background: 'var(--accent-dim)', border: '1px solid var(--border-glow)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Bot size={16} color="var(--accent)" />
                  </div>
                  <div style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: '4px 18px 18px 18px',
                  }}>
                    <TypingIndicator />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </>
          )}
        </div>

        {/* Input bar */}
        <div style={{ padding: '16px 28px 24px' }}>
          <div style={{
            display: 'flex', gap: 12, alignItems: 'flex-end',
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 16, padding: '12px 12px 12px 18px',
            transition: 'border-color 0.2s',
          }}
          onFocusCapture={e => e.currentTarget.style.borderColor = 'var(--border-glow)'}
          onBlurCapture={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Message TaskBot..."
              rows={1}
              style={{
                flex: 1, background: 'none', border: 'none', outline: 'none',
                color: 'var(--text-primary)', fontSize: 14, fontFamily: 'DM Sans',
                resize: 'none', lineHeight: 1.6, maxHeight: 120, overflowY: 'auto',
              }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              style={{
                width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                background: input.trim() && !loading ? 'var(--accent)' : 'var(--bg-hover)',
                border: 'none', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s', color: input.trim() && !loading ? '#080c14' : 'var(--text-muted)',
              }}
            >
              <Send size={16} />
            </button>
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 10 }}>
            Press Enter to send · Shift+Enter for new line
          </p>
        </div>
      </main>
    </div>
  );
}
