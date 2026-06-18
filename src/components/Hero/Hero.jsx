import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Bot, CheckCircle2, Send, ShieldAlert } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const [messages, setMessages] = useState([
    { text: "What can I automate for you today?", isBot: true, chips: ['Summarize Case Gaps', 'Validate SOL Status', 'Review Intake Forms'] }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleChipSelect = (chip) => {
    if (isTyping) return;
    const history = [...messages, { text: chip, isBot: false }];
    setMessages(history);
    setIsTyping(true);

    setTimeout(() => {
      let aiOutput = "Conflict engine analysis complete. No overlapping claims or representations located.";
      if (chip.includes('Summary')) aiOutput = "AI extraction complete. 14 critical nodes isolated and indexed to active intake charts.";
      if (chip.includes('SOL')) aiOutput = "SOL timeline tracked safely: Target lock is March 14, 2027. (22 months remain).";

      setMessages([...history, { text: aiOutput, isBot: true }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <section className="hero-section">
      <div className="hero-container">
        
        {/* Main Header Copy Block */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-title"
        >
          The <span className="font-serif-premium italic title-italic-accent">last</span> legal platform <br /> you’ll ever need.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hero-subtitle"
        >
          Litify’s all-in-one legal software empowers law firms and corporate legal departments to turn operations into impact. Agentic AI workflows handle complexity cleanly.
        </motion.p>

        {/* CTA Elements */}
        <div className="hero-buttons">
          <button className="btn-secondary-pill">See Litify AI</button>
          <button className="btn-primary-pill">
            Get a Personalized Demo <ArrowRight className="arrow" />
          </button>
        </div>

        {/* Split UI Canvas Interface Frame Block - Reference Screenshot 2026-06-18 115924.png */}
        <div className="canvas-wrapper">
          <div className="canvas-grid">
            
            {/* Left Column: Blueprint Tracker */}
            <div className="blueprint-column">
              <h4 className="column-label">Action Workflow Mapping</h4>
              <div className="node-list">
                {['Intake Questionnaire', 'AI Matter Summary', 'Matter Created'].map((label, idx) => (
                  <div key={idx} className="blueprint-node">
                    <div className="node-icon-wrapper">
                      <CheckCircle2 className="node-check" />
                    </div>
                    <div className="node-content-box">
                      <span className="node-title-text">{label}</span>
                      <span className="node-status-tag">Verified</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="blueprint-footer-note">
                <ShieldAlert className="note-icon" /> Click prompt chips on the right sandbox console to trigger live agent state routing logic.
              </div>
            </div>

            {/* Right Column: Console Interface Container */}
            <div className="console-column">
              <div className="console-header">
                <div className="console-status-group">
                  <Bot className="console-bot-icon animate-pulse" />
                  <span className="console-title">Agentic Workflow Terminal</span>
                </div>
                <span className="console-pill-tag">Action Needed</span>
              </div>

              <div className="console-chat-feed">
                <AnimatePresence initial={false}>
                  {messages.map((msg, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: msg.isBot ? -12 : 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`chat-bubble-row ${msg.isBot ? 'bot-row' : 'user-row'}`}
                    >
                      <div className={`bubble ${msg.isBot ? 'bot-bubble' : 'user-bubble'}`}>
                        <p>{msg.text}</p>
                      </div>
                      
                      {msg.chips && (
                        <div className="chip-container">
                          {msg.chips.map((chip, cIdx) => (
                            <button 
                              key={cIdx} 
                              onClick={() => handleChipSelect(chip)}
                              disabled={isTyping}
                              className="interactive-chip"
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {isTyping && <div className="typing-indicator">Processing operational nodes...</div>}
              </div>

              <div className="console-input-dock">
                <input type="text" placeholder="Type @ to attach files and blueprints..." className="console-input" disabled />
                <button className="console-send-btn"><Send className="w-4 h-4" /></button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}