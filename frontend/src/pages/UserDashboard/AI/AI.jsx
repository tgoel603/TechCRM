import "./AI.css";
import { useState } from "react";
import { Send, Bot, User, Sparkles, BookOpen, Scale, FileSearch } from "lucide-react";

const suggestions = [
  { icon: <BookOpen size={16} />, text: "Summarize recent case law on IP infringement in India" },
  { icon: <Scale size={16} />, text: "Draft a non-disclosure agreement clause" },
  { icon: <FileSearch size={16} />, text: "Find precedents for wrongful termination cases" },
  { icon: <Sparkles size={16} />, text: "Review contract for unfair arbitration clauses" },
];

const initialMessages = [
  { role: "ai", text: "Hello! I'm your AI legal assistant. I can help you with legal research, drafting documents, finding case precedents, or answering questions about Indian law. How can I assist you today?" },
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    const aiReply = {
      role: "ai",
      text: `I understand your query about "${input}". Based on current Indian jurisprudence and relevant precedents, here is a preliminary analysis:\n\nThis matter involves complex legal considerations. I recommend reviewing the relevant sections of the applicable statute and consulting recent Supreme Court judgments on this topic. Would you like me to pull up specific case citations or draft a legal brief on this issue?`,
    };
    setMessages((prev) => [...prev, userMsg, aiReply]);
    setInput("");
  };

  return (
    <div style={{ display: "flex", gap: 16, height: "calc(100vh - 140px)" }}>
      {/* Sidebar panel */}
      <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 12, flexShrink: 0 }}>
        <div className="panel" style={{ padding: 16 }}>
          <div className="panel-title" style={{ marginBottom: 12 }}>Quick Prompts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {suggestions.map((s, i) => (
              <button
                key={i}
                className="btn btn-secondary"
                style={{ justifyContent: "flex-start", textAlign: "left", padding: "8px 12px", gap: 8, fontSize: 12, height: "auto", whiteSpace: "normal", lineHeight: 1.4 }}
                onClick={() => setInput(s.text)}
              >
                <span style={{ flexShrink: 0, color: "#3b82f6" }}>{s.icon}</span>
                {s.text}
              </button>
            ))}
          </div>
        </div>

        <div className="panel" style={{ padding: 16 }}>
          <div className="panel-title" style={{ marginBottom: 10 }}>Capabilities</div>
          {["Case law research", "Document drafting", "Contract review", "Legal Q&A", "Precedent search", "Statute analysis"].map((c) => (
            <div key={c} style={{ fontSize: 12, color: "#374151", padding: "5px 0", borderBottom: "1px solid hsl(214,32%,96%)", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "#10b981" }}>✓</span> {c}
            </div>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="panel" style={{ flex: 1, display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "14px 20px", borderBottom: "1px solid hsl(214,32%,91%)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, background: "hsl(221,83%,53%)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Bot size={18} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Legal AI Assistant</div>
            <div style={{ fontSize: 12, color: "#10b981" }}>Online · Powered by AI</div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0, background: m.role === "ai" ? "hsl(221,83%,53%)" : "hsl(142,71%,45%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {m.role === "ai" ? <Bot size={14} color="white" /> : <User size={14} color="white" />}
              </div>
              <div style={{ maxWidth: "72%", background: m.role === "ai" ? "#fff" : "hsl(221,83%,53%)", border: m.role === "ai" ? "1px solid hsl(214,32%,91%)" : "none", color: m.role === "ai" ? "#111827" : "white", borderRadius: m.role === "ai" ? "0 12px 12px 12px" : "12px 0 12px 12px", padding: "10px 14px", fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid hsl(214,32%,91%)", display: "flex", gap: 8 }}>
          <input
            className="form-input"
            style={{ flex: 1 }}
            placeholder="Ask a legal question, request a draft, or search for case law..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <button className="btn btn-primary" onClick={send} style={{ padding: "8px 14px" }}>
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
