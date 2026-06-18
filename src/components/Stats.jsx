import React, { useState } from 'react';
import { ArrowUpRight, Shield, Zap, Scale, Briefcase } from 'lucide-react';

export default function Stats() {
  const [filter, setFilter] = useState('All');

  const solutions = [
    { area: 'Plaintiff Practice Management', category: 'Firms', type: 'High Volume Operations', desc: 'Accelerate settlement discovery velocity through automated case workflows.', icon: <Scale /> },
    { area: 'Corporate Legal Departments', category: 'Enterprise', type: 'In-House Scalability', desc: 'Control outside legal spend thresholds natively inside corporate modules.', icon: <Briefcase /> },
    { area: 'Insurance Defense Systems', category: 'Firms', type: 'Compliance Metrics', desc: 'Validate automated LEDES billing standards safely to prevent collection leakage.', icon: <Shield /> },
    { area: 'Public Sector Portfolio Tracking', category: 'Enterprise', type: 'Government Data Mapping', desc: 'Secure infrastructure management engineered for complex tracking networks.', icon: <Zap /> }
  ];

  const filteredSolutions = filter === 'All' ? solutions : solutions.filter(s => s.category === filter);

  return (
    <section className="py-24 bg-white border-t border-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Filter Controls Panel */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="bg-blue-100 text-blue-700 text-[11px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full">Practice Architecture</span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mt-4">Solutions built for every team</h2>
          </div>
          
          {/* Functional Button Switcher Filter Array */}
          <div className="bg-slate-100 border border-slate-200 p-1.5 rounded-full flex gap-1">
            {['All', 'Firms', 'Enterprise'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${filter === cat ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Card Display Matrix Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSolutions.map((sol, i) => (
            <div 
              key={i} 
              className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between min-h-[280px] shadow-sm hover:shadow-xl hover:border-blue-500 group transition-all duration-300"
            >
              <div>
                <div className="p-3 bg-white border border-slate-200 text-blue-600 rounded-xl inline-block mb-4 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                  {React.cloneElement(sol.icon, { className: 'w-5 h-5' })}
                </div>
                <span className="block text-[10px] uppercase font-extrabold tracking-wider text-blue-500 mb-1">{sol.type}</span>
                <h3 className="text-base font-black text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">{sol.area}</h3>
                <p className="text-xs text-slate-500 font-medium mt-2.5 leading-relaxed">{sol.desc}</p>
              </div>
              <div className="pt-4 flex items-center gap-1 text-xs font-bold text-slate-800 cursor-pointer group-hover:underline">
                <span>Deploy Engine Matrix</span> <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}