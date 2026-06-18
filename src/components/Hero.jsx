import React from 'react';
import { ArrowRight, Activity, ShieldCheck, Database, BarChart3, Fingerprint, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  
  // Custom mock visual blocks generated to cycle inside the auto moving stream sections
  const rowOneVisuals = [
    { title: "Active Kanban Board Dashboard", detail: "1,240 cases pipeline synchronized", icon: <Activity className="text-blue-500" /> },
    { title: "AI Discovery Ingestion Node", detail: "4.8M metadata strings indexed", icon: <Cpu className="text-indigo-500" /> },
    { title: "Dynamic Intake Form Matrix", detail: "Structured logic flow validated", icon: <Database className="text-emerald-500" /> },
    { title: "SOC2 Compliance Tracking Log", detail: "Real-time ledger isolation logs", icon: <Fingerprint className="text-cyan-500" /> }
  ];

  const rowTwoVisuals = [
    { title: "Predictive Analytics Engine", detail: "99.4% precision billing forecasts", icon: <BarChart3 className="text-amber-500" /> },
    { title: "Biometric Signature Authorizer", detail: "Legally compliant tracking protocol", icon: <ShieldCheck className="text-teal-500" /> },
    { title: "Litify Case Expert Architecture", detail: "Agentic execution validation ready", icon: <Activity className="text-blue-500" /> },
    { title: "LEDES Ledger System API", detail: "Automated billing dispatch engine", icon: <Database className="text-indigo-500" /> }
  ];

  return (
    <section className="relative bg-white pt-20 pb-28 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Animated Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight max-w-5xl mx-auto leading-[1.05]"
        >
          The <span className="font-serif italic text-blue-600 font-normal tracking-wide">last</span> legal platform <br /> you’ll ever need.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-8 text-lg sm:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium"
        >
          Litify’s all-in-one legal software empowers law firms and corporate legal departments to turn operations into impact. Agentic AI workflows handle complex technical tasks automatically.
        </motion.p>

        {/* Action Controls */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button className="w-full sm:w-auto px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-900 font-extrabold rounded-full border border-slate-200 transition-all text-sm tracking-wide">
            See Litify AI
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-full shadow-xl shadow-blue-500/20 transition-all text-sm tracking-wide flex items-center justify-center gap-2 group">
            Get a Personalized Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 🔄 AUTOMATIC ROW-BASED MOVING VISUALS SECTIONS - Staggered Animations */}
        <div className="mt-20 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] space-y-6 mask-fade-edges pointer-events-none select-none">
          
          {/* Row One: Left-to-Right Loop */}
          <div className="w-full overflow-hidden flex">
            <div className="animate-marquee-fast flex gap-6 whitespace-nowrap py-2">
              {[...rowOneVisuals, ...rowOneVisuals, ...rowOneVisuals].map((block, idx) => (
                <div 
                  key={idx} 
                  className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 w-[340px] sm:w-[400px] shrink-0 flex items-center gap-4 text-left shadow-sm bg-gradient-to-br from-white to-slate-50/50"
                >
                  <div className="p-3 bg-white border border-slate-100 rounded-xl shadow-sm shadow-slate-100 shrink-0">
                    {block.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 tracking-tight">{block.title}</h4>
                    <p className="text-xs text-slate-500 font-bold mt-0.5">{block.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row Two: Right-to-Left Reverse Loop */}
          <div className="w-full overflow-hidden flex">
            <div className="animate-marquee-reverse flex gap-6 whitespace-nowrap py-2">
              {[...rowTwoVisuals, ...rowTwoVisuals, ...rowTwoVisuals].map((block, idx) => (
                <div 
                  key={idx} 
                  className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 w-[340px] sm:w-[400px] shrink-0 flex items-center gap-4 text-left shadow-sm bg-gradient-to-br from-white to-slate-50/50"
                >
                  <div className="p-3 bg-white border border-slate-100 rounded-xl shadow-sm shadow-slate-100 shrink-0">
                    {block.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 tracking-tight">{block.title}</h4>
                    <p className="text-xs text-slate-500 font-bold mt-0.5">{block.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Corporate Network Banner */}
        <div className="mt-20 border-t border-slate-100 pt-12">
          <p className="text-xs font-black text-slate-400 tracking-widest uppercase">Trusted by hundreds of enterprise legal teams</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-12 sm:gap-16 opacity-30 grayscale contrast-200 font-serif italic text-xl sm:text-2xl font-black text-slate-800">
            <span>POND LEHOCKY</span>
            <span>acceptance insurance</span>
            <span>UNITED STATES POSTAL SERVICE</span>
            <span>Brown & Crouppen</span>
          </div>
        </div>

      </div>
    </section>
  );
}