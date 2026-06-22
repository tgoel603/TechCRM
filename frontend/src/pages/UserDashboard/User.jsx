import React, { useState, useRef, useEffect, useCallback } from 'react';
import './User.css';
import { 
  Scale, Users, Briefcase, Gavel, FileText, Bot, CheckSquare, 
  MessageSquare, FolderLock, CreditCard, BarChart3, Users2, Settings, 
  ChevronRight, Search, Bell, Calendar, Sun, Moon, ChevronDown, User, 
  LogOut, Plus, FileUp, ShieldAlert, Clock, ArrowUpRight, TrendingUp, 
  Filter, MoreVertical, Send, Sparkles, X, Check, Trash2, Edit3,
  AlertCircle, CheckCircle2, RefreshCw, Menu, ChevronLeft
} from 'lucide-react';
// ─── Subpage imports ─────────────────────────────────────────────────────────
import Dashboard      from './Dashboard/Dashboard';
import ClientsPage    from './Clients/Clients';
import CasesPage      from './Cases/Cases';
import HearingsPage   from './Hearings/Hearings';
import AppointmentPage from './Appointment/Appointment';
import DocumentsPage  from './Documents/Documents';
import AIAssistant    from './AIAssistant/AIAssistant';
import TasksPage      from './Tasks/Tasks';
import Communications from './Communications/Communications';
import ContractsPage  from './Contracts/Contracts';
import BillingPage    from './Billing/Billing';
import ReportsPage    from './Reports/Reports';
import TeamPage       from './Team/Team';
import SettingsPage   from './Settings/Settings';
import { MyProfilePage, MyCalendarPage, AccountSettingsPage } from './AccountPages/AccountPages';

// ─── Static data ────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { name: 'Dashboard',       icon: BarChart3 },
  { name: 'Clients',         icon: Users,      badge: '845' },
  { name: 'Cases',           icon: Briefcase,  hasSub: true },
  { name: 'Hearings',        icon: Gavel,      badge: '12' },
  { name: 'Appointment',     icon: Calendar },
  { name: 'Documents',       icon: FileText },
  { name: 'AI Assistant',    icon: Bot,        highlight: true },
  { name: 'Tasks',           icon: CheckSquare },
  { name: 'Communications',  icon: MessageSquare },
  { name: 'Contracts',       icon: FolderLock },
  { name: 'Billing',         icon: CreditCard },
  { name: 'Reports',         icon: TrendingUp },
  { name: 'Team',            icon: Users2 },
  { name: 'Settings',        icon: Settings },
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'Case Assigned',     desc: 'You have been set as Lead on Supreme Court Appeal #459.',  time: '10m ago', icon: Briefcase,  color: 'text-[#245BFF] bg-[#245BFF]/10', read: false },
  { id: 2, title: 'Document Signed',   desc: 'NDA signed by client Apex Corp Ltd.',                      time: '1h ago',  icon: FileText,   color: 'text-[#10B981] bg-[#10B981]/10', read: false },
  { id: 3, title: 'Payment Received',  desc: 'Retainer invoice #INV-9023 cleared: ₹3,50,000',           time: '3h ago',  icon: CreditCard, color: 'text-purple-600 bg-purple-50',    read: false },
  { id: 4, title: 'Court Reminder',    desc: 'Hearing before Judge Malhotra tomorrow at 10:30 AM.',      time: '5h ago',  icon: Gavel,      color: 'text-[#F59E0B] bg-[#F59E0B]/10', read: false },
];

const INITIAL_TASKS = [
  { id: 1, label: 'File cross-examination brief for Apex Corp',           due: 'In 2 hours', done: true,  priority: 'border-l-[#EF4444]' },
  { id: 2, label: 'Review merger clause adjustments from partner counsel', due: 'By 5 PM',   done: true,  priority: 'border-l-[#245BFF]' },
  { id: 3, label: 'Upload dynamic interrogatory discoveries to portal',    due: 'Tonight',   done: false, priority: 'border-l-[#F59E0B]' },
  { id: 4, label: 'Verify client account retainer balance invoices',       due: 'Tomorrow',  done: false, priority: 'border-l-[#10B981]' },
];

const INITIAL_CASES = [
  { id: 'LC-2026-09', client: 'Alpha Corp Ltd',  type: 'Intellectual Property', attorney: 'Sarah Johnson', status: 'Active Trial',   statusColor: 'bg-[#245BFF]/10 text-[#245BFF]' },
  { id: 'LC-2026-14', client: 'Reliance Petro',  type: 'Corporate Mergers',     attorney: 'David Miller',  status: 'Discovery',      statusColor: 'bg-[#F59E0B]/10 text-[#F59E0B]' },
  { id: 'LC-2026-88', client: 'Priya Sharma',    type: 'Employment Dispute',    attorney: 'Sarah Johnson', status: 'Settlement',     statusColor: 'bg-purple-100 text-purple-700' },
  { id: 'LC-2026-95', client: 'Zeta Global Inc', type: 'Antitrust Suit',        attorney: 'Elena Rostova', status: 'Dismissed',      statusColor: 'bg-[#EF4444]/10 text-[#EF4444]' },
  { id: 'LC-2026-102',client: 'Nova Pharma Ltd', type: 'Patent Infringement',   attorney: 'Sarah Johnson', status: 'Active Trial',   statusColor: 'bg-[#245BFF]/10 text-[#245BFF]' },
  { id: 'LC-2026-110',client: 'GreenCore Energy',type: 'Environmental Law',     attorney: 'David Miller',  status: 'Under Review',   statusColor: 'bg-indigo-100 text-indigo-700' },
];

const HEARINGS = [
  { time: '02:00 PM', court: 'Delhi High Court',       judge: 'Justice Malhotra',  client: 'Acme Corp',     status: 'Confirmed' },
  { time: '03:30 PM', court: 'District Court Bench 4', judge: 'Judge Singhania',   client: 'Rajesh Kumar',  status: 'Pending' },
  { time: 'Tomorrow', court: 'Supreme Court',           judge: 'Chief Bench',       client: 'Vanguard Group',status: 'Scheduled' },
];

const AI_SUGGESTIONS = [
  'Summarize Case #LC-2026-09',
  'Draft NDA for Apex Corp',
  'Legal Research: Patent Infringement',
  'Predict outcome for Case #LC-2026-88',
];

// ─── AI call helper ──────────────────────────────────────────────────────────

async function callLexisAI(messages) {
  const systemPrompt = `You are LexisAI™, an elite AI co-counsel assistant embedded in a legal CRM platform for an Indian law firm. You help Senior Attorney Sarah Johnson with case analysis, legal drafting, research, and court strategy.

Your responses should be:
- Concise and professional (2-4 sentences unless drafting a document)
- Reference Indian legal context when relevant (Indian courts, IPC, CPC, Companies Act, etc.)
- Use specific case IDs and client names when mentioned
- Offer concrete next steps or ask clarifying questions
- Occasionally mention relevant precedents or statutes

Never say you cannot help with legal matters. Always provide substantive assistance.`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1000,
      system: systemPrompt,
      messages: messages.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text })),
    }),
  });
  const data = await response.json();
  return data.content?.[0]?.text || 'Analysis complete. Please provide more details to proceed.';
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(toast.id), 3500);
    return () => clearTimeout(t);
  }, [toast.id, onDismiss]);

  const colors = {
    success: 'bg-[#10B981] text-white',
    error:   'bg-[#EF4444] text-white',
    info:    'bg-[#245BFF] text-white',
  };

  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium min-w-[260px] ${colors[toast.type]}`}>
      {toast.type === 'success' && <CheckCircle2 size={16} />}
      {toast.type === 'error'   && <AlertCircle size={16} />}
      {toast.type === 'info'    && <Sparkles size={16} />}
      <span className="flex-1">{toast.message}</span>
      <button onClick={() => onDismiss(toast.id)} className="opacity-70 hover:opacity-100"><X size={14} /></button>
    </div>
  );
}

function AddTaskModal({ dark, onAdd, onClose }) {
  const [label, setLabel] = useState('');
  const [due, setDue] = useState('');
  const [priority, setPriority] = useState('border-l-[#245BFF]');

  const priorities = [
    { label: 'Urgent',  value: 'border-l-[#EF4444]', color: 'bg-[#EF4444]' },
    { label: 'High',    value: 'border-l-[#245BFF]', color: 'bg-[#245BFF]' },
    { label: 'Medium',  value: 'border-l-[#F59E0B]', color: 'bg-[#F59E0B]' },
    { label: 'Low',     value: 'border-l-[#10B981]', color: 'bg-[#10B981]' },
  ];

  const handleSubmit = () => {
    if (!label.trim()) return;
    onAdd({ id: Date.now(), label: label.trim(), due: due || 'No deadline', done: false, priority });
    onClose();
  };

  const bd = dark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-[#E5E7EB] text-[#0F172A]';
  const inp = dark ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400' : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0F172A]';

  return (
    <div className="fixed inset-0 bg-transparent z-50 flex items-center justify-center p-4">
      <div className={`rounded-[18px] border p-6 max-w-sm w-full shadow-2xl ${bd}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-base">New Task</h3>
          <button onClick={onClose} className="text-[#64748B] hover:text-[#EF4444]"><X size={18} /></button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-[#64748B] block mb-1">Task Description *</label>
            <input
              autoFocus
              value={label}
              onChange={e => setLabel(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              placeholder="e.g. File brief for case #..."
              className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#245BFF] ${inp}`}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#64748B] block mb-1">Due</label>
            <input
              value={due}
              onChange={e => setDue(e.target.value)}
              placeholder="e.g. By 5 PM, Tomorrow..."
              className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#245BFF] ${inp}`}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#64748B] block mb-2">Priority</label>
            <div className="flex gap-2">
              {priorities.map(p => (
                <button
                  key={p.value}
                  onClick={() => setPriority(p.value)}
                  className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold text-white transition-all ${p.color} ${priority === p.value ? 'ring-2 ring-offset-1 ring-current opacity-100' : 'opacity-50'}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className={`flex-1 border rounded-xl py-2 text-xs font-bold transition-colors ${dark ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-[#E5E7EB] text-slate-700 hover:bg-[#F8FAFC]'}`}>Cancel</button>
          <button onClick={handleSubmit} className="flex-1 bg-[#245BFF] hover:bg-[#245BFF]/90 text-white py-2 rounded-xl text-xs font-bold transition-all">Add Task</button>
        </div>
      </div>
    </div>
  );
}

function AddClientModal({ dark, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Corporate');
  const bd = dark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-[#E5E7EB] text-[#0F172A]';
  const inp = dark ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400' : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0F172A]';
  return (
    <div className="fixed inset-0 bg-transparent z-50 flex items-center justify-center p-4">
      <div className={`rounded-[18px] border p-6 max-w-sm w-full shadow-2xl ${bd}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-base">Add New Client</h3>
          <button onClick={onClose} className="text-[#64748B] hover:text-[#EF4444]"><X size={18} /></button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-[#64748B] block mb-1">Client / Company Name *</label>
            <input autoFocus value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Apex Corp Ltd" className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#245BFF] ${inp}`} />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#64748B] block mb-1">Client Type</label>
            <select value={type} onChange={e => setType(e.target.value)} className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#245BFF] ${inp}`}>
              {['Corporate','Individual','Government','NGO'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className={`flex-1 border rounded-xl py-2 text-xs font-bold transition-colors ${dark ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-[#E5E7EB] text-slate-700 hover:bg-[#F8FAFC]'}`}>Cancel</button>
          <button onClick={() => { if(name.trim()) { onAdd(name.trim(), type); onClose(); } }} className="flex-1 bg-[#10B981] hover:bg-[#10B981]/90 text-white py-2 rounded-xl text-xs font-bold transition-all">Add Client</button>
        </div>
      </div>
    </div>
  );
}

function CreateCaseModal({ dark, onClose, onAdd }) {
  const [caseType, setCaseType] = useState('Civil');
  const [client, setClient] = useState('');
  const [attorney, setAttorney] = useState('Sarah Johnson');
  const bd = dark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-[#E5E7EB] text-[#0F172A]';
  const inp = dark ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400' : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0F172A]';
  return (
    <div className="fixed inset-0 bg-transparent z-50 flex items-center justify-center p-4">
      <div className={`rounded-[18px] border p-6 max-w-sm w-full shadow-2xl ${bd}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-base">Create New Case</h3>
          <button onClick={onClose} className="text-[#64748B] hover:text-[#EF4444]"><X size={18} /></button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-[#64748B] block mb-1">Client Name *</label>
            <input autoFocus value={client} onChange={e => setClient(e.target.value)} placeholder="e.g. Reliance Industries" className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#245BFF] ${inp}`} />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#64748B] block mb-1">Matter Type</label>
            <select value={caseType} onChange={e => setCaseType(e.target.value)} className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#245BFF] ${inp}`}>
              {['Civil','Criminal','Corporate','Intellectual Property','Employment','Tax','Environmental'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#64748B] block mb-1">Assign Attorney</label>
            <select value={attorney} onChange={e => setAttorney(e.target.value)} className={`w-full border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#245BFF] ${inp}`}>
              {['Sarah Johnson','David Miller','Elena Rostova','Arjun Mehta'].map(a => <option key={a}>{a}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className={`flex-1 border rounded-xl py-2 text-xs font-bold transition-colors ${dark ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-[#E5E7EB] text-slate-700 hover:bg-[#F8FAFC]'}`}>Cancel</button>
          <button onClick={() => { if(client.trim()) { onAdd(client.trim(), caseType, attorney); onClose(); } }} className="flex-1 bg-[#245BFF] hover:bg-[#245BFF]/90 text-white py-2 rounded-xl text-xs font-bold transition-all">Create Case</button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function LegalTechDashboard() {
  // Core UI state
  const [activeMenu, setActiveMenu]                 = useState('Dashboard');
  const [dark, setDark]                             = useState(false);
  const [sidebarOpen, setSidebarOpen]               = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showLogoutModal, setShowLogoutModal]       = useState(false);
  const [showNotifications, setShowNotifications]   = useState(false);
  const [toasts, setToasts]                         = useState([]);

  // Modal state
  const [showAddTask, setShowAddTask]     = useState(false);
  const [showAddClient, setShowAddClient] = useState(false);
  const [showCreateCase, setShowCreateCase] = useState(false);

  // Data state
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [tasks, setTasks]                 = useState(INITIAL_TASKS);
  const [cases, setCases]                 = useState(INITIAL_CASES);
  const [caseFilter, setCaseFilter]       = useState('');
  const [searchQuery, setSearchQuery]     = useState('');

  // AI state
  const [aiInput, setAiInput]       = useState('');
  const [aiMessages, setAiMessages] = useState([
    { role: 'assistant', text: "Hello Sarah. I've analyzed the updates for case #LA-2026-89. Would you like me to draft the standard Court Notice or run a quick prediction model on Justice Malhotra's historical rulings?" }
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Stats (reactive)
  const activeCases = cases.filter(c => c.status === 'Active Trial' || c.status === 'Discovery' || c.status === 'Settlement' || c.status === 'Under Review').length;
  const doneTasks   = tasks.filter(t => t.done).length;
  const unreadCount = notifications.filter(n => !n.read).length;

  // Scroll chat to bottom
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [aiMessages]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('[data-dropdown]')) {
        setShowProfileDropdown(false);
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Toast helper
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);
  const dismissToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);

  // Send AI message with real API call
  const handleSendMessage = async (e) => {
    e?.preventDefault();
    const msg = aiInput.trim();
    if (!msg || aiLoading) return;
    const newMessages = [...aiMessages, { role: 'user', text: msg }];
    setAiMessages(newMessages);
    setAiInput('');
    setAiLoading(true);
    try {
      const reply = await callLexisAI(newMessages);
      setAiMessages(prev => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setAiMessages(prev => [...prev, { role: 'assistant', text: 'Connection error. Please check your network and try again.' }]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSuggestion = (s) => { setAiInput(s); };

  // Task actions
  const toggleTask   = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTask   = (id) => { setTasks(prev => prev.filter(t => t.id !== id)); addToast('Task removed', 'info'); };
  const addTask      = (task) => { setTasks(prev => [...prev, task]); addToast('Task added successfully!'); };

  // Notification actions
  const markAllRead  = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const dismissNotif = (id) => setNotifications(prev => prev.filter(n => n.id !== id));

  // Case filter
  const filteredCases = cases.filter(c =>
    !caseFilter || c.id.toLowerCase().includes(caseFilter.toLowerCase()) || c.client.toLowerCase().includes(caseFilter.toLowerCase())
  );

  // Search filter across cases/clients
  const searchResults = searchQuery.length > 1
    ? cases.filter(c => c.id.toLowerCase().includes(searchQuery.toLowerCase()) || c.client.toLowerCase().includes(searchQuery.toLowerCase()) || c.type.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  // Client add
  const handleAddClient = (name, type) => {
    addToast(`Client "${name}" (${type}) added successfully!`);
  };

  // Case add
  const handleCreateCase = (client, caseType, attorney) => {
    const newId = `LC-2026-${(Math.floor(Math.random() * 900) + 100)}`;
    setCases(prev => [{ id: newId, client, type: caseType, attorney, status: 'Active Trial', statusColor: 'bg-[#245BFF]/10 text-[#245BFF]' }, ...prev]);
    addToast(`Case ${newId} created for ${client}`);
  };

  // Theme classes
  const bg     = dark ? 'bg-slate-900 text-white'   : 'bg-[#F8FAFC] text-[#0F172A]';
  const card   = dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-[#E5E7EB]';
  const muted  = dark ? 'text-slate-400'              : 'text-[#64748B]';
  const border = dark ? 'border-slate-700'             : 'border-[#E5E7EB]';
  const inp    = dark ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400' : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0F172A]';
  const hdr    = dark ? 'bg-slate-800/90 border-slate-700' : 'bg-white/90 border-[#E5E7EB]';
  const side   = dark ? 'bg-slate-800 border-slate-700'    : 'bg-white border-[#E5E7EB]';
  const heading= dark ? 'text-white'                   : 'text-[#0F172A]';

  // ─── Content router ───────────────────────────────────────────────────────
  const renderContent = () => {
    switch (activeMenu) {
      case 'Clients':        return <ClientsPage />;
      case 'Cases':          return <CasesPage />;
      case 'Hearings':       return <HearingsPage />;
      case 'Appointment':    return <AppointmentPage />;
      case 'Documents':      return <DocumentsPage />;
      case 'AI Assistant':   return <AIAssistant />;
      case 'Tasks':          return <TasksPage />;
      case 'Communications': return <Communications />;
      case 'Contracts':      return <ContractsPage />;
      case 'Billing':        return <BillingPage />;
      case 'Reports':        return <ReportsPage />;
      case 'Team':           return <TeamPage />;
      case 'Settings':       return <SettingsPage />;
      case 'My Profile':     return <MyProfilePage />;
      case 'My Calendar':    return <MyCalendarPage />;
      case 'Account Settings': return <AccountSettingsPage />;
      case 'Dashboard':
      default:               return <Dashboard />;
    }
  };

  return (
    <div className={`min-h-screen font-sans antialiased flex selection:bg-[#245BFF]/10 selection:text-[#245BFF] ${bg}`}>
      
      {/* Toast stack */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
        {toasts.map(t => <Toast key={t.id} toast={t} onDismiss={dismissToast} />)}
      </div>

      {/* Modals */}
      {showAddTask    && <AddTaskModal    dark={dark} onAdd={addTask}        onClose={() => setShowAddTask(false)} />}
      {showAddClient  && <AddClientModal  dark={dark} onAdd={handleAddClient} onClose={() => setShowAddClient(false)} />}
      {showCreateCase && <CreateCaseModal dark={dark} onAdd={handleCreateCase} onClose={() => setShowCreateCase(false)} />}

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── SIDEBAR ────────────────────────────────────────────── */}
      <aside className={`w-[280px] fixed top-0 bottom-0 left-0 z-40 flex flex-col justify-between border-r transition-transform duration-300 ${side} ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div>
          <div className={`p-6 border-b ${border}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#245BFF] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#245BFF]/20">
                  <Scale size={22} />
                </div>
                <div>
                  <h1 className={`font-bold text-lg tracking-tight ${heading}`}>LegalTech CRM</h1>
                  <p className="text-[11px] font-medium text-[#245BFF] tracking-wider uppercase">AI Legal Platform</p>
                </div>
              </div>
              <button className="lg:hidden text-[#64748B]" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
            </div>
            <div className="mt-5 relative">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${muted}`} size={16} />
              <input
                type="text"
                placeholder="Search clients, cases..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-4 py-2 border rounded-xl text-sm focus:outline-none focus:border-[#245BFF] transition-all ${inp}`}
              />
            </div>
            {/* Inline search results */}
            {searchResults.length > 0 && searchQuery.length > 1 && (
              <div className={`absolute left-4 right-4 mt-1 rounded-xl border shadow-xl z-50 overflow-hidden ${card}`}>
                {searchResults.slice(0, 4).map(c => (
                  <button key={c.id} className={`w-full text-left px-4 py-2.5 text-xs border-b last:border-0 hover:bg-[#245BFF]/5 transition-colors ${border}`}>
                    <span className="font-bold">{c.id}</span> — <span className={muted}>{c.client}</span>
                    <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full ${c.statusColor}`}>{c.status}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-220px)] custom-scrollbar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => { setActiveMenu(item.name); setSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-[12px] transition-all duration-200 group text-left ${
                    isActive ? 'bg-[#245BFF] text-white font-medium shadow-md shadow-[#245BFF]/10' : `${muted} hover:bg-[#245BFF]/5 hover:text-[${dark ? 'white' : '#0F172A'}]`
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={isActive ? 'text-white' : `${muted} group-hover:text-[#245BFF] transition-colors`} />
                    <span className="text-[14px] font-medium">{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${isActive ? 'bg-white/20 text-white' : `${dark ? 'bg-slate-700 text-slate-300' : 'bg-[#F8FAFC] text-[#64748B]'} border ${border}`}`}>
                      {item.name === 'Cases' ? cases.length : item.badge}
                    </span>
                  )}
                  {item.hasSub && <ChevronRight size={14} className={`transition-transform ${isActive ? 'text-white' : muted} group-hover:translate-x-0.5`} />}
                </button>
              );
            })}
          </nav>
        </div>

        <div className={`p-4 border-t ${border} ${dark ? 'bg-slate-700/30' : 'bg-[#F8FAFC]'} rounded-b-[18px]`}>
          <div className={`flex items-center justify-between text-xs ${muted}`}>
            <span>v2.0 (Fluent)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span> Production Ready</span>
          </div>
        </div>
      </aside>

      {/* ── MAIN ───────────────────────────────────────────────── */}
      <div className="lg:pl-[280px] w-full flex flex-col min-h-screen">

        {/* HEADER */}
        <header className={`h-20 sticky top-0 z-20 px-4 md:px-8 flex items-center justify-between backdrop-blur-md border-b ${hdr}`}>
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-xl border text-[#64748B] border-[#E5E7EB]" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
            <div className={`hidden sm:flex items-center gap-2 text-sm font-medium`}>
              <span className={`${muted} hover:text-[#245BFF] cursor-pointer transition-colors`}>Dashboard</span>
              <span className={muted}>/</span>
              <span className={heading}>{activeMenu}</span>
            </div>
          </div>

          <div className="relative w-full max-w-md hidden md:block mx-4">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${muted}`} size={18} />
            <input
              type="text"
              placeholder="Search cases, clients, documents..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 border rounded-[12px] text-sm focus:outline-none focus:border-[#245BFF] transition-all ${inp}`}
            />
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            {/* Dark mode toggle */}
            <button
              onClick={() => { setDark(d => !d); addToast(dark ? 'Light mode on' : 'Dark mode on', 'info'); }}
              className={`p-2.5 rounded-xl border transition-all ${dark ? 'bg-slate-700 border-slate-600 text-yellow-300' : 'hover:bg-[#F8FAFC] border-[#E5E7EB] text-[#64748B]'}`}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Notifications */}
            <div className="relative" data-dropdown>
              <button
                onClick={() => { setShowNotifications(n => !n); setShowProfileDropdown(false); }}
                className={`p-2.5 rounded-xl border transition-all relative ${showNotifications ? 'bg-[#245BFF]/10 border-[#245BFF] text-[#245BFF]' : `hover:bg-[#F8FAFC] border ${border} ${muted}`}`}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF4444] rounded-full ring-2 ring-white text-[8px] flex items-center justify-center"></span>
                )}
              </button>

              {showNotifications && (
                <div className={`absolute right-0 mt-3 w-80 border rounded-[18px] shadow-xl p-4 z-40 ${card}`}>
                  <div className={`flex justify-between items-center mb-3 pb-2 border-b ${border}`}>
                    <h4 className={`font-bold text-sm ${heading}`}>Notifications</h4>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && <span className="text-xs bg-[#245BFF]/10 text-[#245BFF] px-2 py-0.5 rounded-full font-medium">{unreadCount} Unread</span>}
                      <button onClick={markAllRead} className={`text-[10px] ${muted} hover:text-[#245BFF]`}>Mark all read</button>
                    </div>
                  </div>
                  <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
                    {notifications.length === 0 && <p className={`text-center text-xs py-4 ${muted}`}>All caught up! ✓</p>}
                    {notifications.map(n => (
                      <div key={n.id} className={`flex gap-3 p-2 rounded-xl hover:bg-[#245BFF]/5 transition-colors cursor-pointer relative ${n.read ? 'opacity-60' : ''}`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${n.color}`}><n.icon size={15} /></div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-semibold ${heading}`}>{n.title}</p>
                          <p className={`text-[11px] ${muted} line-clamp-2 mt-0.5`}>{n.desc}</p>
                          <span className={`text-[10px] ${muted} block mt-1`}>{n.time}</span>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); dismissNotif(n.id); }} className={`${muted} hover:text-[#EF4444] shrink-0`}><X size={12} /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative" data-dropdown>
              <button
                onClick={() => { setShowProfileDropdown(d => !d); setShowNotifications(false); }}
                className={`flex items-center gap-3 p-1.5 rounded-xl transition-all border border-transparent hover:border-${border}`}
              >
                <div className="w-9 h-9 bg-gradient-to-tr from-[#245BFF] to-blue-400 text-white font-bold rounded-xl flex items-center justify-center shadow-sm text-xs">SJ</div>
                <div className="text-left hidden xl:block">
                  <p className={`text-xs font-bold leading-tight ${heading}`}>Sarah Johnson</p>
                  <p className={`text-[11px] ${muted}`}>Senior Attorney</p>
                </div>
                <ChevronDown size={14} className={`${muted} hidden xl:block`} />
              </button>

              {showProfileDropdown && (
                <div className={`absolute right-0 mt-3 w-56 border rounded-[18px] shadow-xl p-2 z-40 ${card}`}>
                  <div className={`p-3 border-b ${border} mb-1`}>
                    <p className={`text-xs ${muted}`}>Signed in as</p>
                    <p className={`text-sm font-bold truncate ${heading}`}>sarah.j@lawfirm.com</p>
                  </div>
                  {[{ icon: User, label: 'My Profile' }, { icon: Calendar, label: 'My Calendar' }, { icon: Settings, label: 'Account Settings' }].map(item => (
                    <button key={item.label} onClick={() => { setActiveMenu(item.label); setShowProfileDropdown(false); }} className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium ${muted} hover:${heading} hover:bg-[#F8FAFC]/10 rounded-xl transition-all`}>
                      <item.icon size={15} /> {item.label}
                    </button>
                  ))}
                  <div className={`border-t ${border} my-1`}></div>
                  <button
                    onClick={() => { setShowProfileDropdown(false); setShowLogoutModal(true); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#EF4444] hover:bg-[#EF4444]/5 rounded-xl transition-all"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="p-4 md:p-8 flex-1 max-w-[1600px] w-full mx-auto">
          <div key={activeMenu} className="dashboard-page-animate">
            {renderContent()}
          </div>
        </main>

        {/* FOOTER */}
        <footer className={`mt-auto border-t py-4 px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs ${muted} ${dark ? 'bg-slate-800 border-slate-700' : 'bg-white border-[#E5E7EB]'}`}>
          <div className="flex items-center gap-2">
            <span className={`font-bold ${heading}`}>LegalTech CRM</span>
            <span>•</span>
            <span>v2.0 LTS</span>
          </div>
          <div className="flex items-center gap-4 font-medium">
            <a href="#privacy" className="hover:text-[#245BFF] transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-[#245BFF] transition-colors">Terms</a>
            <a href="#support" className="hover:text-[#245BFF] transition-colors">Support</a>
          </div>
          <span>© 2026 LegalTech CRM Inc.</span>
        </footer>
      </div>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-transparent z-50 flex items-center justify-center p-4">
          <div className={`border rounded-[18px] p-6 max-w-sm w-full shadow-2xl ${card}`}>
            <div className="w-12 h-12 rounded-xl bg-[#EF4444]/10 text-[#EF4444] flex items-center justify-center mb-4">
              <ShieldAlert size={24} />
            </div>
            <h3 className={`text-base font-bold ${heading}`}>Confirm Logout</h3>
            <p className={`text-xs ${muted} mt-2 leading-relaxed`}>
              Are you sure you want to end your session? Unsaved drafts may not be synced.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowLogoutModal(false)}
                className={`flex-1 border py-2 rounded-xl text-xs font-bold transition-colors ${dark ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-[#E5E7EB] text-slate-700 hover:bg-[#F8FAFC]'}`}
              >
                Cancel
              </button>
              <button
                onClick={() => { setShowLogoutModal(false); addToast('Session ended. Redirecting…', 'info'); }}
                className="flex-1 bg-[#EF4444] hover:bg-[#EF4444]/90 text-white py-2 rounded-xl text-xs font-bold transition-all shadow-md"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
