import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import "./FAQ.css";

const faqData = [
  {
    question: "How long does it take to get started?",
    answer:
      "You can create your account and start using LegalTech CRM in just a few minutes. No technical setup is needed."
  },
  {
    question: "Can I move my existing client data?",
    answer:
      "Yes. You can easily import clients, cases, contacts, and documents using Excel or CSV files."
  },
  {
    question: "Can my team work together?",
    answer:
      "Absolutely. You can invite team members and assign different roles and permissions."
  },
  {
    question: "Is my client information secure?",
    answer:
      "Yes. We use secure cloud infrastructure, encrypted storage, role-based access, and automatic backups."
  },
  {
    question: "Can I automate daily tasks?",
    answer:
      "Yes. You can automate reminders, follow-ups, notifications, billing workflows, and case updates."
  },
  {
    question: "Do you provide customer support?",
    answer:
      "Yes. We provide onboarding help, email support, documentation, and priority support plans."
  }
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  const handleToggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">

        <div className="faq-header">
          <div className="faq-badge">
            Frequently Asked Questions
          </div>

          <h2 className="faq-title">
            Questions people usually ask about
            <span> LegalTech CRM</span>
          </h2>

          <p className="faq-subtitle">
            Everything you need to know before getting started.
          </p>
        </div>

        <div className="faq-list">

          {faqData.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${
                active === index ? "active" : ""
              }`}
            >
              <button
                className="faq-question"
                onClick={() => handleToggle(index)}
              >
                <span>{item.question}</span>

                <div className="faq-icon">
                  {active === index ? (
                    <Minus size={18} />
                  ) : (
                    <Plus size={18} />
                  )}
                </div>
              </button>

              <div
                className={`faq-answer-wrapper ${
                  active === index ? "open" : ""
                }`}
              >
                <div className="faq-answer">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}