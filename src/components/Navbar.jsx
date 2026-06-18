import React, { useState } from 'react';
import { ChevronDown, Menu, X, Activity, Sparkles, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuItems = {
    Product: ['Platform Overview', 'Litify AI Architecture', 'Security Modules', 'Integrations Hub'],
    Solutions: ['Plaintiff Practice', 'Corporate Legal', 'Insurance Defense', 'Mass Tort Tracker'],
    Customers: ['Enterprise Case Studies', 'User Testimonials', 'ROI Intelligence'],
    Resources: ['Legal Tech Insights', 'Compliance Library', 'Documentation']
  };

  return (
    <div className="w-full bg-white font-sans sticky top-0 z-50 shadow-sm select-none">
      
      {/* 📣 INFINITE MOVING ANNOUNCEMENT TICKER - Loop Animation */}
      <div className="w-full bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white text-xs sm:text-sm py-3 border-b border-blue-900/40 overflow-hidden flex items-center">
        <div className="animate-ticker flex whitespace-nowrap gap-12 font-medium tracking-wider uppercase">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center shrink-0">
              <span className="flex items-center gap-2 text-cyan-400 font-bold">
                <Sparkles className="w-4 h-4 animate-spin-slow" /> TECHCRM ACE IS LIVE
              </span>
              <span>Deploying Next-Gen <span className="font-serif italic text-blue-400 lowercase font-light">agentic AI case workflows</span> globally</span>
              <span className="text-slate-500">•</span>
              <span className="text-emerald-400 font-bold">UPDATED FOR 2026</span>
              <span>Enterprise compliance modules passing rigorous SOC2 audit checkpoints</span>
              <span className="text-slate-500">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navigation Unit */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo */}
            <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-2.5 cursor-pointer">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black text-slate-900 tracking-tight">LITIFY<span className="text-blue-600 font-light">|crm</span></span>
            </motion.div>

            {/* Dropdown Items Menu */}
            <div className="hidden lg:flex items-center gap-8 font-bold text-slate-600 text-[14px] tracking-wide uppercase">
              {Object.keys(menuItems).map((key) => (
                <div 
                  key={key} 
                  className="relative py-6 cursor-pointer"
                  onMouseEnter={() => setActiveDropdown(key)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="flex items-center gap-1 hover:text-blue-600 transition-colors focus:outline-none tracking-wider">
                    <span>{key}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${activeDropdown === key ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === key && (
                      <motion.div 
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        className="absolute top-full left-0 w-64 bg-white border border-slate-100 shadow-2xl rounded-2xl p-3 mt-1 normal-case text-left"
                      >
                        {menuItems[key].map((subItem, i) => (
                          <motion.div 
                            key={i} 
                            whileHover={{ x: 4 }}
                            className="px-3 py-2.5 text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-all font-bold flex items-center justify-between group"
                          >
                            <span>{subItem}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-blue-600 transition-opacity" />
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-6">
              <span className="text-sm font-bold tracking-wider uppercase text-slate-700 hover:text-blue-600 cursor-pointer transition-colors">Log in</span>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTab={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-extrabold text-xs tracking-widest uppercase shadow-md shadow-blue-500/10"
              >
                Request Demo
              </motion.button>
            </div>

            {/* Mobile Nav Toggle */}
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-slate-700 hover:text-blue-600 transition-colors">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Wrapper */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-4 overflow-hidden"
            >
              {Object.keys(menuItems).map((key) => (
                <div key={key} className="space-y-1">
                  <div className="text-xs font-black text-slate-400 uppercase tracking-widest">{key}</div>
                  {menuItems[key].map((sub, i) => (
                    <div key={i} className="block text-base font-bold text-slate-800 hover:text-blue-600 pl-2 py-1 cursor-pointer">
                      {sub}
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}