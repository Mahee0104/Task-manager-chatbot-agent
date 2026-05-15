import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, CheckSquare, Zap, TrendingUp, ArrowRight, Plus, Clock } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { tasksAPI, chatAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function StatCard({ icon: Icon, label, value, sub, color, bg, onClick }) {
  return (
    <div
      onClick={onClick}
      className="glass glass-hover"
      style={{
        borderRadius: 16, padding: '22px 24px', cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.2s', position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute', top: -10, right: -10, width: 80, height: 80,
        borderRadius: '50%', background: bg, opacity: 0.6, filter: 'blur(20px)',
      }} />
      <div style={{
        width: 40, height: 40, borderRadius: 12, background: bg,
        border: `1px solid ${color}30`, display: 'flex', alignItems: 'center',
        justifyContent: 'center', marginBottom: 16,
      }}>
        <Icon size={18} color={color} />
      </div>
      <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 30, color, marginBottom: 4 }}>
        {value ?? '—'}
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
        {label}
      </div>
      {sub && <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{sub}</div>}
    </div>
  );
}

function QuickAction({ label, desc, icon: Icon, color, onClick }) {
  return (
    <button onClick={onClick} className="glass glass-hover" style={{
      display: 'flex', alignItems: 'center', gap: 14, width: '100%',
      padding: '16px 20px', borderRadius: 14, border: 'none', cursor: 'pointer',
      textAlign: 'left', transition: 'all 0.2s', marginBottom: 10,
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 10, flexShrink: 0,
        background: `${color}18`, border: `1px solid ${color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon size={16} color={color} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{desc}</div>
      </div>
      <ArrowRight size={15} color="var(--text-muted)" />
    </button>
  );
}

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      tasksAPI.list().then(r => setTasks(r.data)).catch(() => {}),
      chatAPI.history().then(r => setChatHistory(r.data)).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  const pending = tasks.filter(t => !(t.status === 'completed' || t.completed));
  const done = tasks.filter(t => t.status === 'completed' || t.completed);
  const completionRate = tasks.length ? Math.round((done.length / tasks.length) * 100) : 0;

  const recentTasks = [...tasks].reverse().slice(0, 4);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />

      <main className="gradient-bg page-enter" style={{ flex: 1, overflowY: 'auto', padding: '32px 40px' }}>
        {/* Greeting */}
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 26, marginBottom: 6 }}>
            {greeting}, {user?.name?.split(' ')[0] || 'there'} 👋
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            Here's what's happening with your tasks today.
          </p>
        </div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 32 }}>
          <StatCard
            icon={CheckSquare} label="Total Tasks" value={loading ? null : tasks.length}
            sub={`${pending.length} pending`} color="var(--accent)" bg="var(--accent-dim)"
            onClick={() => navigate('/tasks')}
          />
          <StatCard
            icon={TrendingUp} label="Completion Rate" value={loading ? null : `${completionRate}%`}
            sub={`${done.length} completed`} color="var(--green)" bg="var(--green-dim)"
          />
          <StatCard
            icon={Clock} label="Pending Tasks" value={loading ? null : pending.length}
            sub="Need attention" color="#fbbf24" bg="rgba(251,191,36,0.12)"
            onClick={() => navigate('/tasks')}
          />
          <StatCard
            icon={MessageSquare} label="Chat Sessions" value={loading ? null : chatHistory.length}
            sub="Messages with AI" color="var(--purple)" bg="var(--purple-dim)"
            onClick={() => navigate('/chat')}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 24 }}>
          {/* Recent Tasks */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16 }}>Recent Tasks</h2>
              <button onClick={() => navigate('/tasks')} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--accent)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4,
              }}>
                View all <ArrowRight size={13} />
              </button>
            </div>

            {loading ? (
              [1,2,3,4].map(i => <div key={i} className="shimmer" style={{ height: 56, borderRadius: 12, marginBottom: 8 }} />)
            ) : recentTasks.length === 0 ? (
              <div className="glass" style={{ borderRadius: 14, padding: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
                No tasks yet. <button onClick={() => navigate('/tasks')} style={{ color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Add one →</button>
              </div>
            ) : (
              recentTasks.map(task => {
                const isDone = task.status === 'completed' || task.completed;
                return (
                  <div key={task.id} className="glass glass-hover" style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '14px 18px', borderRadius: 12, marginBottom: 8,
                    opacity: isDone ? 0.65 : 1,
                  }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                      background: isDone ? 'var(--green)' : '#fbbf24',
                    }} />
                    <span style={{ flex: 1, fontSize: 14, textDecoration: isDone ? 'line-through' : 'none', color: 'var(--text-primary)' }}>
                      {task.title}
                    </span>
                    <span style={{
                      fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
                      background: isDone ? 'var(--green-dim)' : 'rgba(251,191,36,0.1)',
                      color: isDone ? 'var(--green)' : '#fbbf24',
                    }}>
                      {isDone ? 'Done' : 'Pending'}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* Quick Actions */}
          <div>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Quick Actions</h2>
            <QuickAction
              icon={MessageSquare} label="Chat with AI" desc="Ask your assistant anything"
              color="var(--accent)" onClick={() => navigate('/chat')}
            />
            <QuickAction
              icon={Plus} label="Add Task" desc="Create a new task"
              color="var(--green)" onClick={() => navigate('/tasks')}
            />
            <QuickAction
              icon={Zap} label="AI Planning" desc="Let AI plan your day"
              color="var(--purple)" onClick={() => navigate('/chat')}
            />

            {/* Completion bar */}
            {!loading && tasks.length > 0 && (
              <div className="glass" style={{ borderRadius: 14, padding: '18px 20px', marginTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Progress</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>{completionRate}%</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg-hover)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 3,
                    width: `${completionRate}%`,
                    background: 'linear-gradient(90deg, var(--accent), var(--green))',
                    transition: 'width 0.8s ease',
                  }} />
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
                  {done.length} of {tasks.length} tasks completed
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
