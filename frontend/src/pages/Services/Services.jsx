import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, Lock, Globe, Database, Server, FileText, Cpu, Scale, Fingerprint, BrainCircuit, ChevronRight, ArrowUpRight } from 'lucide-react';
import './Services.css';

const services = [
  { title: "Cyber Law Consultation", desc: "Expert navigation through cyber litigation, digital torts, and jurisdictional challenges in cyberspace.", icon: Shield, img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80" },
  { title: "Data Privacy Compliance", desc: "Protecting organizational integrity with rigorous privacy frameworks and risk assessment protocols.", icon: Lock, img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" },
  { title: "GDPR Compliance", desc: "End-to-end audit and implementation of European data sovereignty and privacy standards.", icon: Globe, img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" },
  { title: "Digital Evidence", desc: "Secure, chain-of-custody compliant storage and forensic preservation for legal assets.", icon: Database, img: "https://images.unsplash.com/photo-1558494949-ef010bbbb317?auto=format&fit=crop&w=800&q=80" },
  { title: "E-Discovery Solutions", desc: "Advanced forensic discovery pipelines for large-scale data retrieval and processing.", icon: Server, img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80" },
  { title: "IT Contract Review", desc: "AI-driven analysis of infrastructure agreements, SLA verification, and liability assessment.", icon: FileText, img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" },
  { title: "SaaS Management", desc: "Streamlined lifecycle tracking, compliance monitoring, and renewal optimization for cloud contracts.", icon: Cpu, img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" },
  { title: "Licensing Support", desc: "Patent and software licensing defense, verification, and IP portfolio management.", icon: Scale, img: "https://images.unsplash.com/photo-1589829085413-56de8918c520?auto=format&fit=crop&w=800&q=80" },
  { title: "Signature Verification", desc: "Cryptographic validation of electronic authentication protocols and secure identity assurance.", icon: Fingerprint, img: "https://images.unsplash.com/photo-1599507593446-5f0426f8d070?auto=format&fit=crop&w=800&q=80" },
  { title: "Dispute Resolution", desc: "Virtual mediation platforms designed for high-speed, cost-effective digital legal resolution.", icon: BrainCircuit, img: "https://images.unsplash.com/photo-1477039181255-7d2d0913912d?auto=format&fit=crop&w=800&q=80" }
];

export default function Services() {
  return (
    <div className="services-page-canvas">
      {/* 1. HERO BANNER */}
      <section className="services-hero-banner">
        <div className="absolute inset-0 bg-blue-900/40" />
        <motion.div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-6xl font-black text-white mb-6">Architecting the Future of <br/><span className="text-blue-300">Legal Technology</span></h1>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg">Next-gen digital infrastructure for firms that demand precision, security, and velocity.</p>
        </motion.div>
      </section>

      {/* 2. TECH CAROUSEL */}
      <section className="bg-white py-8 border-b border-slate-100 overflow-hidden">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, ease: "linear", repeat: Infinity }} className="flex gap-12 whitespace-nowrap text-blue-600 font-bold tracking-widest">
           {[...Array(6)].map((_, i) => <div key={i}>● BLOCKCHAIN 2.0 ● AI-DRIVEN LITIGATION ● QUANTUM COMPLIANCE ● ZERO-TRUST ARCHITECTURE</div>)}
        </motion.div>
      </section>

      {/* 3-12. DYNAMIC SERVICE SECTIONS */}
      {services.map((service, idx) => (
  <section key={idx} className="py-24 relative overflow-hidden bg-slate-50">
    {/* Animated background mesh glow */}
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-50 via-slate-50 to-slate-50" 
    />
    
    <div className="container mx-auto px-6 relative">
      <motion.div 
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 gap-12 items-center bg-white p-8 md:p-16 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 group"
      >
        {/* TEXT CONTENT WITH STAGGERED REVEAL */}
        <motion.div 
          initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={idx % 2 !== 0 ? 'md:order-2' : ''}
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.span whileHover={{ rotate: 10 }} className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
              <service.icon size={22} />
            </motion.span>
            <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.3em]">Operational Node {String(idx + 1).padStart(2, '0')}</span>
          </div>
          
          <h2 className="text-5xl font-black text-slate-900 mb-6 leading-[1.05] tracking-tighter">
            {service.title}
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-8">
            {service.desc} Utilizing our proprietary forensic algorithms, we ensure your operation is not just compliant, but fully future-proofed against evolving digital threats.
          </p>

          <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all flex items-center gap-2 hover:gap-4 group/btn">
            Explore Technical Specs <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* IMAGE WITH PARALLAX GLOW */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl"
        >
          {/* Parallax Image Hover */}
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.7 }}
            src={service.img} 
            alt={service.title} 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 to-transparent" />
          
          {/* Glass Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-8 left-8 bg-white/80 backdrop-blur-xl px-8 py-4 rounded-3xl border border-white/50 shadow-2xl"
          >
             <p className="text-slate-900 font-black text-sm tracking-widest uppercase">Encryption Status: <span className="text-blue-600">Active</span></p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  </section>
))}
    <section className="signature-services-section">
  <div className="container mx-auto px-6 mb-16 text-center">
    <h2 className="text-4xl font-black text-white mb-4">Signature Specialization Nodes</h2>
    <p className="text-blue-50 text-lg opacity-90">Core operational frameworks engineered for digital enterprise security.</p>
  </div>

  <div className="flex gap-6 overflow-hidden py-10">
    <motion.div 
      animate={{ x: ["0%", "-50%"] }} 
      transition={{ duration: 50, ease: "linear", repeat: Infinity }} 
      className="flex gap-8 px-4"
    >
      {[...services, ...services].map((s, i) => (
        <motion.div 
          key={i}
          whileHover={{ y: -12 }}
          className="min-w-[320px] p-8 rounded-[2rem] bg-white shadow-[0_20px_40px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.2)] transition-all"
        >
          <div className="mb-6 inline-flex p-4 rounded-3xl bg-blue-50 text-blue-600">
            <s.icon size={28} />
          </div>
          <h4 className="font-black text-slate-900 text-xl mb-2">{s.title}</h4>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            Advanced {s.title.toLowerCase()} protocols designed for enterprise scalability and rigorous data protection.
          </p>
          <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
            Explore Documentation <ChevronRight size={16} />
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section>
    </div>
  );
}