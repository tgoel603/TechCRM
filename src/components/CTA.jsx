import React, { useState } from 'react';
import { ArrowRight, X, Calendar, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CTA() {
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full bg-white font-sans">
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 py-20 px-4 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%)] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Get more with an <span className="font-serif italic text-slate-950 font-normal">enterprise</span> platform.</h2>
          <p className="text-blue-100 max-w-xl mx-auto text-sm sm:text-base">Start driving premium technical workflows and unmatched business compliance frameworks smoothly today.</p>
          <div className="pt-4">
            <button 
              onClick={() => setShowModal(true)}
              className="bg-white text-slate-900 hover:bg-slate-50 px-10 py-4 rounded-full font-bold text-[15px] tracking-wide shadow-2xl transition-all hover:scale-105 active:scale-95"
            >
              Schedule Consult Live
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Modal Sheet Overlay */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop Dismiss click layer */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => { setShowModal(false); setSubmitted(false); }}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" 
            />

            {/* Modal Card content box wrapper */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full relative z-10 border border-slate-100 shadow-2xl text-left"
            >
              <button 
                onClick={() => { setShowModal(false); setSubmitted(false); }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>

              {!submitted ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-blue-600">
                    <Calendar className="w-5 h-5" />
                    <span className="text-xs font-extrabold uppercase tracking-widest">Instant Scheduling Portal</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Lock your strategic demo overview</h3>
                  <p className="text-slate-500 text-xs font-medium leading-relaxed">Enter your organization parameters below to initiate an integrated architectural configuration test loop with an implementation director.</p>
                  
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Corporate Email Address</label>
                      <input type="email" placeholder="name@organization.com" className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 font-medium focus:outline-none focus:border-blue-600 transition-colors" />
                    </div>
                    <button 
                      onClick={() => setSubmitted(true)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                    >
                      Confirm Booking Track <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="text-center py-6 space-y-4"
                >
                  <div className="w-12 h-12 bg-emerald-50 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Booking Instantiated</h3>
                  <p className="text-slate-500 text-xs font-medium max-w-xs mx-auto leading-relaxed">Your routing confirmation pipeline is locked. Check your email directory for access link tokens shortly.</p>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}