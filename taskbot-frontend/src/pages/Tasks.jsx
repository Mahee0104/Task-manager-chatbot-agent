import { useState, useEffect } from 'react';
import { Plus, Check, Clock, CheckCircle2, Circle, Inbox, Loader } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { tasksAPI } from '../services/api';

function TaskItem({ task, onComplete }) {
  const [completing, setCompleting] = useState(false);
  const isDone = task.status === 'completed' || task.completed;

  const handleComplete = async () => {
    if (isDone) return;
    setCompleting(true);
    try { await onComplete(task.id); }
    finally { setCompleting(false); }
  };

  return (
    <div className="task-enter glass glass-hover" style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '14px 18px', borderRadius: 12, marginBottom: 8,
      opacity: isDone ? 0.6 : 1, transition: 'all 0.2s',
    }}>
      <button onClick={handleComplete} disabled={isDone || completing} style={{
        background: 'none', border: 'none', cursor: isDone ? 'default' : 'pointer',
        color: isDone ? 'var(--green)' : 'var(--text-muted)', padding: 0, flexShrink: 0,
        display: 'flex', alignItems: 'center', transition: 'color 0.15s',
      }}
      onMouseEnter={e => { if (!isDone) e.currentTarget.style.color = 'var(--green)'; }}
      onMouseLeave={e => { if (!isDone) e.currentTarget.style.color = 'var(--text-muted)'; }}
      >
        {completing ? (
          <Loader size={18} style={{ animation: 'spin 0.7s linear infinite' }} />
        ) : isDone ? (
          <CheckCircle2 size={18} />
        ) : (
          <Circle size={18} />
        )}
      </button>

      <span style={{
        flex: 1, fontSize: 14, color: 'var(--text-primary)',
        textDecoration: isDone ? 'line-through' : 'none',
        transition: 'text-decoration 0.2s',
      }}>
        {task.title}
      </span>

      <span style={{
        fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
        padding: '3px 10px', borderRadius: 20,
        background: isDone ? 'var(--green-dim)' : 'rgba(251,191,36,0.1)',
        color: isDone ? 'var(--green)' : '#fbbf24',
        border: `1px solid ${isDone ? 'rgba(52,211,153,0.2)' : 'rgba(251,191,36,0.2)'}`,
        flexShrink: 0,
      }}>
        {isDone ? 'Done' : 'Pending'}
      </span>
    </div>
  );
}

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState('');
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState('all'); // all | pending | completed
  const [summary, setSummary] = useState(null);

  const fetchTasks = async () => {
    try {
      const [tasksRes, summaryRes] = await Promise.all([
        tasksAPI.list(),
        tasksAPI.summary(),
      ]);
      setTasks(tasksRes.data);
      setSummary(summaryRes.data);
    } catch {
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleAdd = async e => {
    e.preventDefault();
    const title = input.trim();
    if (!title) return;
    setAdding(true);
    try {
      await tasksAPI.add(title);
      setInput('');
      fetchTasks();
    } finally {
      setAdding(false);
    }
  };

  const handleComplete = async (id) => {
    await tasksAPI.complete(id);
    fetchTasks();
  };

  const filtered = tasks.filter(t => {
    const isDone = t.status === 'completed' || t.completed;
    if (filter === 'pending') return !isDone;
    if (filter === 'completed') return isDone;
    return true;
  });

  const pendingCount = tasks.filter(t => !(t.status === 'completed' || t.completed)).length;
  const doneCount = tasks.length - pendingCount;

  const FILTERS = [
    { id: 'all', label: 'All', count: tasks.length },
    { id: 'pending', label: 'Pending', count: pendingCount },
    { id: 'completed', label: 'Completed', count: doneCount },
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />

      <main className="gradient-bg page-enter" style={{ flex: 1, overflowY: 'auto', padding: '32px 40px' }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 26, marginBottom: 6 }}>
            My Tasks
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            {summary ? summary : `${pendingCount} pending · ${doneCount} completed`}
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'Total Tasks', value: tasks.length, color: 'var(--accent)', bg: 'var(--accent-dim)' },
            { label: 'Pending', value: pendingCount, color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' },
            { label: 'Completed', value: doneCount, color: 'var(--green)', bg: 'var(--green-dim)' },
          ].map(stat => (
            <div key={stat.label} className="glass" style={{ borderRadius: 14, padding: '18px 22px' }}>
              <div style={{ fontSize: 28, fontFamily: 'Syne', fontWeight: 800, color: stat.color, marginBottom: 4 }}>
                {loading ? '—' : stat.value}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Add task */}
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
          <input
            className="input-field"
            value={input} onChange={e => setInput(e.target.value)}
            placeholder="Add a new task..."
            disabled={adding}
            style={{ flex: 1 }}
          />
          <button className="btn-primary" type="submit" disabled={adding || !input.trim()} style={{
            display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, padding: '12px 20px',
          }}>
            {adding ? (
              <Loader size={15} style={{ animation: 'spin 0.7s linear infinite' }} />
            ) : (
              <Plus size={15} />
            )}
            Add
          </button>
        </form>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {FILTERS.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: '7px 16px', borderRadius: 20, border: 'none', cursor: 'pointer',
              background: filter === f.id ? 'var(--accent-dim)' : 'transparent',
              color: filter === f.id ? 'var(--accent)' : 'var(--text-secondary)',
              borderColor: filter === f.id ? 'var(--border-glow)' : 'transparent',
              border: `1px solid ${filter === f.id ? 'var(--border-glow)' : 'transparent'}`,
              fontSize: 13, fontWeight: 600, transition: 'all 0.15s', fontFamily: 'DM Sans',
            }}>
              {f.label} <span style={{ opacity: 0.7, marginLeft: 4 }}>{f.count}</span>
            </button>
          ))}
        </div>

        {/* Task list */}
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[1,2,3,4].map(i => (
              <div key={i} className="shimmer" style={{ height: 52, borderRadius: 12 }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <Inbox size={40} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
            <p style={{ fontSize: 14 }}>
              {filter === 'all' ? 'No tasks yet. Add one above!' : `No ${filter} tasks.`}
            </p>
          </div>
        ) : (
          <div>
            {filtered.map(task => (
              <TaskItem key={task.id} task={task} onComplete={handleComplete} />
            ))}
          </div>
        )}
      </main>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
