import "./AIAssistant.css";
import { useState } from "react";
import {
  Send, Bot, User, Sparkles, BookOpen, Scale, FileSearch,
  Settings, Clock, MoreHorizontal, ChevronRight, Paperclip,
  FileText, Gavel, FilePen, HelpCircle, Info, CheckCircle2,
} from "lucide-react";

const suggestions = [
  { icon: <BookOpen size={15} />, text: "Summarize recent case law on IP infringement in India" },
  { icon: <Scale size={15} />, text: "Draft a non-disclosure agreement clause" },
  { icon: <FileSearch size={15} />, text: "Find precedents for wrongful termination cases" },
  { icon: <Sparkles size={15} />, text: "Review contract for unfair arbitration clauses" },
];

const capabilities = [
  "Case law research",
  "Document drafting",
  "Contract review",
  "Legal Q&A",
  "Precedent search",
  "Statute analysis",
  "Citation generator",
];

const quickChips = [
  { icon: <FilePen size={13} />, label: "Draft a lease agreement" },
  { icon: <Gavel size={13} />, label: "Latest Supreme Court judgments" },
  { icon: <FileText size={13} />, label: "Analyze this contract" },
  { icon: <HelpCircle size={13} />, label: "Ask a legal question" },
];

const initialMessages = [
  {
    role: "ai",
    text: "Hello! I'm your AI legal assistant. I can help you with legal research, drafting documents, finding case precedents, or answering questions about Indian law. How can I assist you today?",
  },
];

export default function AIAssistant() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const send = (text) => {
    const msg = text || input;
    if (!msg.trim()) return;
    const userMsg = { role: "user", text: msg };
    const aiReply = {
      role: "ai",
      text: `I understand your query about "${msg}". Based on current Indian jurisprudence and relevant precedents, here is a preliminary analysis:\n\nThis matter involves complex legal considerations. I recommend reviewing the relevant sections of the applicable statute and consulting recent Supreme Court judgments on this topic. Would you like me to pull up specific case citations or draft a legal brief on this issue?`,
    };
    setMessages((prev) => [...prev, userMsg, aiReply]);
    setInput("");
  };

  const hasConversation = messages.length > 1;

  return (
    <div className="ai-layout">
      {/* ── Sidebar ── */}
      <div style={{ width: 220, display: "flex", flexDirection: "column", gap: 12, flexShrink: 0 }}>
        {/* Quick Prompts */}
        <div className="panel" style={{ padding: 14 }}>
          <div className="panel-title" style={{ marginBottom: 12, fontSize: 13 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Sparkles size={14} style={{ color: "hsl(251,80%,55%)" }} />
              Quick Prompts
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {suggestions.map((s, i) => (
              <button key={i} className="quick-prompt-card" onClick={() => setInput(s.text)}>
                <span className="qp-icon">{s.icon}</span>
                <span className="qp-text">{s.text}</span>
                <ChevronRight size={13} className="qp-arrow" />
              </button>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        <div className="panel" style={{ padding: 14 }}>
          <div className="panel-title" style={{ marginBottom: 10, fontSize: 13 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <CheckCircle2 size={14} style={{ color: "hsl(251,80%,55%)" }} />
              Capabilities
            </span>
          </div>
          {capabilities.map((c) => (
            <div key={c} className="capability-item">
              <span style={{ color: "#10b981", flexShrink: 0 }}>✓</span> {c}
            </div>
          ))}
          <button className="explore-all-link">
            <CheckCircle2 size={13} />
            Explore all capabilities
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* ── Chat Panel ── */}
      <div
        className="panel"
        style={{ flex: 1, display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}
      >
        {/* Header */}
        <div
          style={{
            padding: "12px 16px",
            borderBottom: "1px solid hsl(214,32%,91%)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 34, height: 34,
              background: "hsl(221,83%,53%)",
              borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Bot size={17} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: "hsl(222,47%,11%)" }}>Legal AI Assistant</div>
            <div style={{ fontSize: 11, color: "#6b7280", display: "flex", alignItems: "center" }}>
              <span className="online-dot" />
              <span style={{ color: "#10b981", fontWeight: 600 }}>Online</span>
              <span style={{ margin: "0 4px" }}>·</span>
              Powered by Advanced AI
            </div>
          </div>
          <div style={{ display: "flex", gap: 2 }}>
            <button className="chat-header-icon"><Settings size={15} /></button>
            <button className="chat-header-icon"><Clock size={15} /></button>
            <button className="chat-header-icon"><MoreHorizontal size={15} /></button>
          </div>
        </div>

        {/* Messages / Empty State */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: hasConversation ? "16px 20px" : 0,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {hasConversation ? (
            messages.map((m, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  flexDirection: m.role === "user" ? "row-reverse" : "row",
                }}
              >
                <div
                  style={{
                    width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                    background: m.role === "ai" ? "hsl(221,83%,53%)" : "hsl(142,71%,45%)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  {m.role === "ai" ? <Bot size={14} color="white" /> : <User size={14} color="white" />}
                </div>
                <div
                  style={{
                    maxWidth: "72%",
                    background: m.role === "ai" ? "#fff" : "hsl(221,83%,53%)",
                    border: m.role === "ai" ? "1px solid hsl(214,32%,91%)" : "none",
                    color: m.role === "ai" ? "#111827" : "white",
                    borderRadius: m.role === "ai" ? "0 12px 12px 12px" : "12px 0 12px 12px",
                    padding: "10px 14px",
                    fontSize: 13,
                    lineHeight: 1.6,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))
          ) : (
            /* Initial message + empty state */
            <>
              <div style={{ padding: "16px 20px" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0, background: "hsl(221,83%,53%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Bot size={14} color="white" />
                  </div>
                  <div style={{ maxWidth: "72%", background: "#fff", border: "1px solid hsl(214,32%,91%)", color: "#111827", borderRadius: "0 12px 12px 12px", padding: "10px 14px", fontSize: 13, lineHeight: 1.6 }}>
                    {initialMessages[0].text}
                  </div>
                </div>
              </div>
              <div className="empty-state">
                <div className="empty-state-icon-wrap">
                  <Scale size={42} style={{ color: "hsl(251,80%,55%)", opacity: 0.85 }} />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Quick action chips */}
        <div className="chip-bar">
          {quickChips.map((c, i) => (
            <button key={i} className="chip" onClick={() => send(c.label)}>
              {c.icon}
              {c.label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="input-area">
          <div className="input-wrap">
            <input
              placeholder="Ask a legal question, request a draft, or search for case law..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <button className="input-attach" tabIndex={-1}>
              <Paperclip size={15} />
            </button>
          </div>
          <button className="send-btn" onClick={() => send()}>
            <Send size={15} />
          </button>
        </div>

        {/* Footer disclaimer */}
        <div className="chat-footer">
          <span className="disclaimer-text">
            <Info size={12} />
            AI responses may contain errors. Please verify important information.
          </span>
          <a className="view-disclaimer" href="#">
            View AI Disclaimer
            <Info size={11} />
          </a>
        </div>
      </div>
    </div>
  );
}