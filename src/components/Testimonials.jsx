import React from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    { text: 'The organization tools and easy integrations inside the platform transformed our operational throughput completely.', firm: 'EllisDon Capital Group' },
    { text: 'I absolutely love the clean workspace designs! It is user friendly and scales to support complex data rows.', firm: 'QPWB National Law' },
    { text: 'We reduced our manual case processing intervals by over forty percent within sixty days of onboarding.', firm: 'McFarlane Enterprise Law' },
    { text: 'The automated document assembly engine ensures compliance logs match rigorous validation protocols.', firm: 'AmTrust Financial Infrastructure' }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <span className="bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[11px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full">Validation Ecosystem</span>
        <h2 className="text-3xl font-black tracking-tight mt-4">Trusted across premium enterprises</h2>
      </div>

      {/* Infinite Horizontal Infinite Scroll Marquee Strip */}
      <div className="w-full overflow-hidden flex relative items-center mask-image">
        <div className="flex gap-6 whitespace-nowrap animate-marquee py-4">
          {[...reviews, ...reviews].map((rev, i) => (
            <div 
              key={i} 
              className="bg-slate-950 border border-slate-800/80 p-6 rounded-2xl w-[320px] sm:w-[380px] inline-block shrink-0 whitespace-normal shadow-xl"
            >
              <div className="flex gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, idx) => <Star key={idx} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic font-normal">"{rev.text}"</p>
              <div className="mt-4 pt-3 border-t border-slate-800/60">
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">{rev.firm}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}