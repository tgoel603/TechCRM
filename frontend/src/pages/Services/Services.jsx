import React, { useState, useRef } from 'react';
import {
  FolderKanban, Users, Bot, CalendarDays, Receipt, Archive,
  UsersRound, FileSignature, Video, Store, ChevronRight, ArrowUpRight, ChevronDown
} from 'lucide-react';
import './Services.css';

const services = [
  {
    title: "Case Management",
    desc: "Track every matter end-to-end — case number, court, judge, lawyer, status, and stage — with a live timeline of every activity from filing to judgement.",
    icon: FolderKanban,
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
    details: [
      "Full case record — Case Number, Court, Judge, Lawyer, Status & Stage",
      "Next hearing date tracked automatically against your court diary",
      "Complete case timeline — Client Added, Petition Filed, Reply Filed, Evidence, Cross, Arguments, Judgement",
      "Assign cases to junior lawyers and track review approvals",
    ],
  },
  {
    title: "Client Portal",
    desc: "A dedicated, secure dashboard where clients track hearings, payments, documents, and messages — without ever calling the office for an update.",
    icon: Users,
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
    details: [
      "Live dashboard — upcoming hearings, pending payments, and recent documents",
      "Direct secure chat with the assigned lawyer, including images, PDFs & documents",
      "Book office meetings, video meetings, or audio calls in a few clicks",
      "SMS, Email & WhatsApp notifications so nothing is ever missed",
    ],
  },
  {
    title: "AI Legal Assistant",
    desc: "An AI layer across the platform for legal chat, document review, and case summarisation — built to assist, not replace, professional judgement.",
    icon: Bot,
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    details: [
      "AI Legal Chat — ask in plain language, get required documents, applicable law & next steps",
      "AI Document Review — upload a PDF, get missing clauses, risk flags & suggestions",
      "AI Case Summary — upload up to 50 pages, get key facts, issues, arguments & next steps",
      "AI Legal Research across IPC/BNS, the Constitution, Acts, and Supreme Court & High Court judgements",
      "Every AI output carries a disclaimer — informational only, not a substitute for legal advice",
    ],
  },
  {
    title: "Court Diary",
    desc: "Never miss a hearing — a synced calendar with automatic reminders across SMS, WhatsApp, and email, plus Google & Outlook sync.",
    icon: CalendarDays,
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    details: [
      "Today's, upcoming & completed hearings in one calendar view",
      "Auto-reminders via SMS, WhatsApp, and Email before every hearing",
      "Two-way sync with Google Calendar and Outlook",
      "Tasks and meetings tracked alongside hearing schedules",
    ],
  },
  {
    title: "Billing",
    desc: "Generate invoices, track expenses, and reconcile GST — with clear reports on revenue, pending bills, and monthly income.",
    icon: Receipt,
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    details: [
      "Invoicing with integrated payment gateway & downloadable receipts",
      "Expense tracking and GST-ready reports",
      "Time tracking — start/stop timers converted directly into billable hours",
      "Revenue reports — monthly income, pending bills & client growth",
    ],
  },
  {
    title: "Document Vault",
    desc: "Secure, encrypted, audit-logged storage — organised into folders for contracts, notices, evidence, petitions, and court orders.",
    icon: Archive,
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    details: [
      "Organised folders — Contracts, Notices, Evidence, Petitions, Court Orders",
      "Category tagging — Aadhar, PAN, Agreement, FIR, Affidavit, Evidence & more",
      "Clients can upload, download, and share documents directly",
      "Every file timestamped and audit-logged for a defensible record",
    ],
  },
  {
    title: "Team Management",
    desc: "Manage partners, associates, junior lawyers, and support staff — with attendance, leave, payroll, and permission-based access.",
    icon: UsersRound,
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    details: [
      "Manage junior lawyers, assistants & receptionists under one roster",
      "Attendance, leave & payroll tracking for every team member",
      "Granular, role-based permissions across cases and documents",
      "Private internal notes visible only to your team, never clients",
    ],
  },
  {
    title: "eSign",
    desc: "Legally binding electronic signatures for clients, lawyers, and witnesses — built directly into every document workflow.",
    icon: FileSignature,
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
    details: [
      "Client, lawyer & witness signing flows in a single document journey",
      "Full audit trail — identity, timestamp & consent captured for every signature",
      "Works across 100+ ready-to-use legal templates in the platform",
      "Signed documents auto-filed into the relevant case's Document Vault",
    ],
  },
  {
    title: "Video Consultation",
    desc: "Meet clients from anywhere — Zoom, Google Meet, or our inbuilt WebRTC engine — without leaving the platform.",
    icon: Video,
    img: "https://images.unsplash.com/photo-1590650046871-92c887180603?auto=format&fit=crop&w=800&q=80",
    details: [
      "Native integrations with Zoom and Google Meet",
      "Inbuilt WebRTC video calling — no external app required",
      "Consultations bookable directly from the client's dashboard",
      "Session reminders sent via SMS, WhatsApp & Email automatically",
    ],
  },
  {
    title: "Legal Marketplace",
    desc: "Discover verified advocates by city, practice area, and experience — or purchase ready-made legal document templates instantly.",
    icon: Store,
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
    details: [
      "Advocate search by city, practice area, experience, language & ratings",
      "Transparent consultation fees before you book",
      "100+ document templates — Rent Agreement, NDA, Employment Contract, Partnership Deed & more",
      "All marketplace lawyers & firms are KYC and Bar Council verified",
    ],
  },
];

export default function Services() {
  const marqueeRef = useRef(null);
  const [expanded, setExpanded] = useState(() => new Set());

  const toggleExpanded = (idx) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  return (
    <div className="svc-canvas">

      {/* ── 1. HERO ── */}
     <section className="svc-hero">
    <div className="svc-hero-overlay"></div>
    <div className="svc-hero-grid"></div>

    <div className="svc-hero-inner">

        <div className="svc-pill">
            <span className="svc-pill-dot"></span>
            LEGAL TECH SERVICES
        </div>

        <h1 className="svc-hero-title">
            Everything Your Practice Needs,
            <span className="svc-hero-accent">
                {" "}In One Platform
            </span>
        </h1>

        <p className="svc-hero-sub">
            From case management to AI-powered drafting — a complete legal
            practice management suite built for advocates, firms, and corporate legal teams.
        </p>

        <div className="svc-hero-btns">
            <a href="#services" className="svc-btn-primary">
                Explore Services
            </a>

            <a href="/contact-us" className="svc-btn-ghost">
                Talk to an Expert
            </a>
        </div>

    </div>
</section>

      {/* ── 2. TICKER ── */}
      <div className="svc-ticker">
        <div className="svc-ticker-track">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="svc-ticker-item">
              ● AI LEGAL RESEARCH &nbsp;&nbsp; ● SMART COURT DIARY &nbsp;&nbsp; ● SECURE DOCUMENT VAULT &nbsp;&nbsp; ● VERIFIED LEGAL MARKETPLACE &nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── 3. SERVICE SECTIONS ── */}
      <div id="services">
        {services.map((svc, idx) => {
          const Icon = svc.icon;
          const isEven = idx % 2 === 0;
          const isOpen = expanded.has(idx);
          return (
            <section key={idx} className="svc-section">
              <div className="svc-section-glow" />
              <div className="svc-container">
                <div className={`svc-section-grid ${isEven ? '' : 'svc-section-grid-reverse'}`}>

                  {/* Text */}
                  <div className="svc-text-col">
                    <div className="svc-node-row">
                      <div className="svc-icon-box">
                        <Icon size={20} />
                      </div>
                      <span className="svc-node-label">
                        Operational Node {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h2 className="svc-section-title">{svc.title}</h2>
                    <p className="svc-section-desc">{svc.desc}</p>

                    {/* Expandable details — no separate page, expands inline */}
                    <div
                      className={`svc-details-wrap ${isOpen ? 'svc-details-open' : ''}`}
                      aria-hidden={!isOpen}
                    >
                      <ul className="svc-details-list">
                        {svc.details.map((point, i) => (
                          <li key={i}>
                            <ChevronRight size={14} className="svc-details-bullet" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      className="svc-explore-btn"
                      onClick={() => toggleExpanded(idx)}
                      aria-expanded={isOpen}
                    >
                      {isOpen ? 'Show Less' : 'Read More'}
                      {isOpen ? (
                        <ChevronDown size={16} className="svc-explore-chevron svc-explore-chevron-open" />
                      ) : (
                        <ArrowUpRight size={16} />
                      )}
                    </button>
                  </div>

                  {/* Image */}
                  <div className="svc-img-col">
                    <div className="svc-img-wrap">
                      <img src={svc.img} alt={svc.title} className="svc-img" />
                      <div className="svc-img-overlay" />
                    
                    </div>
                  </div>

                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ── 4. SIGNATURE CARDS MARQUEE ── */}
      <section className="svc-signature-section">
        <div className="svc-container">
          <div className="svc-signature-header">
            <span className="svc-pill svc-pill-light">
              <span className="svc-pill-dot svc-pill-dot-white" />
              Signature Nodes
            </span>
            <h2 className="svc-signature-title">Signature Specialization Nodes</h2>
            <p className="svc-signature-sub">
              Core operational modules engineered for modern legal practice management.
            </p>
          </div>
        </div>

        <div className="svc-marquee-wrap">
          <div className="svc-marquee-track">
            {[...services, ...services].map((s, i) => {
              const SIcon = s.icon;
              return (
                <div key={i} className="svc-sig-card">
                  <div className="svc-sig-icon">
                    <SIcon size={24} />
                  </div>
                  <h4 className="svc-sig-name">{s.title}</h4>
                  <p className="svc-sig-desc">
                    {s.desc}
                  </p>
                  <div className="svc-sig-link">
                    Explore Documentation <ChevronRight size={14} />
                  </div>
                  <div className="svc-sig-line" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}