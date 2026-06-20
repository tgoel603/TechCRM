import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  LogOut,
  MessageSquareText,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import './User.css';

const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getStoredAuth = () => {
  try {
    return JSON.parse(localStorage.getItem('techcrmAuth')) || null;
  } catch (error) {
    return null;
  }
};

export default function UserDashboard() {
  const [auth, setAuth] = useState(getStoredAuth);
  const [profile, setProfile] = useState(auth?.user || null);
  const [status, setStatus] = useState('loading');

  const metrics = useMemo(() => ([
    { label: 'Active Matters', value: '18', icon: BriefcaseBusiness, tone: 'blue' },
    { label: 'Pending Reviews', value: '7', icon: FileText, tone: 'amber' },
    { label: 'Client Messages', value: '12', icon: MessageSquareText, tone: 'green' },
    { label: 'Compliance Score', value: '98%', icon: ShieldCheck, tone: 'slate' },
  ]), []);

  useEffect(() => {
    if (!auth?.token) {
      window.history.replaceState({}, '', '/');
      window.dispatchEvent(new Event('techcrm-auth-change'));
      return;
    }

    const loadProfile = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/user/auth/me`, {
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Session expired');
        }

        setProfile(data.user);
        setStatus('ready');
      } catch (error) {
        localStorage.removeItem('techcrmAuth');
        setAuth(null);
        setStatus('expired');
        window.history.replaceState({}, '', '/');
        window.dispatchEvent(new Event('techcrm-auth-change'));
      }
    };

    loadProfile();
  }, [auth]);

  const handleLogout = () => {
    localStorage.removeItem('techcrmAuth');
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new Event('techcrm-auth-change'));
  };

  if (!auth?.token) {
    return null;
  }

  return (
    <main className="user-dashboard-shell">
      <aside className="user-sidebar">
        <div className="user-brand">
          <div className="user-brand-mark">
            <Activity size={18} />
          </div>
          <span>LITIFY<span>|crm</span></span>
        </div>

        <nav className="user-nav">
          <button className="user-nav-item active" type="button"><Activity size={17} /> Overview</button>
          <button className="user-nav-item" type="button"><BriefcaseBusiness size={17} /> Matters</button>
          <button className="user-nav-item" type="button"><CalendarDays size={17} /> Calendar</button>
          <button className="user-nav-item" type="button"><FileText size={17} /> Documents</button>
          <button className="user-nav-item" type="button"><Bell size={17} /> Alerts</button>
        </nav>

        <button className="user-logout" onClick={handleLogout} type="button">
          <LogOut size={17} /> Logout
        </button>
      </aside>

      <section className="user-workspace">
        <header className="user-topbar">
          <div>
            <p className="user-kicker">User Dashboard</p>
            <h1>Welcome, {profile?.name || 'User'}</h1>
          </div>
          <div className="user-profile-pill">
            <UserRound size={17} />
            <span>{profile?.email || auth.user?.email}</span>
          </div>
        </header>

        <section className="user-status-band">
          <div>
            <p>Session Status</p>
            <h2>{status === 'ready' ? 'Authenticated workspace is active' : 'Loading secure workspace'}</h2>
          </div>
          <span><ShieldCheck size={16} /> User access verified</span>
        </section>

        <section className="user-metric-grid">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <article className={`user-metric-card ${item.tone}`} key={item.label}>
                <div className="metric-icon"><Icon size={18} /></div>
                <p>{item.label}</p>
                <strong>{item.value}</strong>
              </article>
            );
          })}
        </section>

        <section className="user-content-grid">
          <article className="user-panel">
            <div className="panel-header">
              <h3>Today</h3>
              <Clock3 size={18} />
            </div>
            <div className="timeline-list">
              <div><span>09:30</span><p>Client discovery call for Sharma vs Apex</p></div>
              <div><span>12:00</span><p>Evidence packet review deadline</p></div>
              <div><span>16:15</span><p>Compliance approval sync</p></div>
            </div>
          </article>

          <article className="user-panel">
            <div className="panel-header">
              <h3>Priority Tasks</h3>
              <CheckCircle2 size={18} />
            </div>
            <div className="task-list">
              <label><input type="checkbox" /> Upload signed retainer package</label>
              <label><input type="checkbox" /> Verify client KYC notes</label>
              <label><input type="checkbox" /> Prepare weekly matter summary</label>
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
