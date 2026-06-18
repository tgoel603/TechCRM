import React, { useState } from 'react';
import { Layers, BarChart3, ShieldCheck, Activity, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { title: 'Intake Management', subtitle: 'Dynamic questionnaires convert consults automatically.', desc: 'Standardize intake loops through client portals that map inputs to matter fields in real time without administrative friction.', metrics: { load: '2.5x Capacity', delay: '-40% Friction' } },
    { title: 'Matter Management', subtitle: 'Centralized enterprise matter intelligence hubs.', desc: 'Track comprehensive timeline updates, manage corporate entity architectures, and build secure case logs natively.', metrics: { load: '100% Tracking', delay: 'Real-time Sync' } },
    { title: 'Document Automation', subtitle: 'Next-gen conditional templating pipelines.', desc: 'Generate complete documentation packages and deploy safe digital authorization arrays instantly to any signer.', metrics: { load: '< 1 Min Draft', delay: '100% Compliant' } },
    { title: 'Reporting Engines', subtitle: 'Turn complex database rows into active intelligence.', desc: 'Transform raw historical matter records straight into functional charting layouts designed for clear executive decision making.', metrics: { load: 'Instant Export', delay: 'Visual Ledger' } }
  ];

  return (
    <div className="w-full font-sans bg-slate-50">
      
      {/* Dynamic Navy Slider Grid Frame */}
      <section className="bg-[#040D21] text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Trade in your <span className="text-slate-500 line-through font-light">system of record</span> <br />
            for a <span className="text-blue-400 underline decoration-blue-500/50 underline-offset-8">platform of action</span>.
          </h2>
          <div className="mt-12 inline-flex items-center bg-slate-900 border border-slate-800 p-2 rounded-full max-w-sm w-full shadow-inner">
            <span className="text-xs font-bold text-slate-500 px-4">System of Record</span>
            <div className="ml-auto bg-blue-600 text-white text-xs font-bold px-6 py-2.5 rounded-full flex items-center gap-1.5 shadow-md">
              Active Mode <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Core Features Tab Workspace Matrix Layout */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Vertical Controller Column */}
          <div className="lg:col-span-4 space-y-2">
            <span className="bg-blue-100 text-blue-700 text-[11px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full">System Capabilities</span>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight mt-3 mb-6">Engineered architecture</h3>
            
            <div className="flex flex-col gap-2">
              {tabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left px-5 py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-between ${activeTab === idx ? 'bg-white border-l-4 border-blue-600 shadow-md text-slate-900' : 'bg-transparent text-slate-400 hover:text-slate-600'}`}
                >
                  <span>{tab.title}</span>
                  {activeTab === idx && <Sparkles className="w-4 h-4 text-blue-600" />}
                </button>
              ))}
            </div>
          </div>

          {/* Right Selected Tab Content Panel Container Screen */}
          <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xl min-h-[380px] flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">Active Workspace Node</span>
                  <span className="bg-emerald-50 text-emerald-700 text-[11px] font-bold px-3 py-1 rounded-full">Optimized</span>
                </div>

                <h4 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">{tabs[activeTab].subtitle}</h4>
                <p className="text-slate-600 text-base leading-relaxed font-normal">{tabs[activeTab].desc}</p>

                {/* Simulated Functional Metric Cards */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Throughput Rate</span>
                    <p className="text-xl font-black text-slate-800 mt-1">{tabs[activeTab].metrics.load}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">System Latency</span>
                    <p className="text-xl font-black text-slate-800 mt-1">{tabs[activeTab].metrics.delay}</p>
                  </div>
                </div>
              </motion.div>
                </AnimatePresence>
          </div>

        </div>
      </section>

    </div>
  );
}