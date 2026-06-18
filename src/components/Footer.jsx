import React from 'react';
import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#040D21] text-white pt-20 pb-10 font-sans border-t border-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-10 border-b border-slate-900/60 pb-16">
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight">LITIFY</span>
            </div>
            <p className="text-slate-400 text-xs font-normal max-w-xs leading-relaxed">The premium enterprise configuration framework driving scalable modern technical legal systems natively.</p>
          </div>

          {[
            { title: 'Product', links: ['Litify Platform', 'Plaintiff Practice', 'Insurance Defense Management', 'Enterprise Legal System'] },
            { title: 'Resources', links: ['Services Hub', 'Community Access', 'System Status', 'Blog Directory'] },
            { title: 'Company', links: ['About Strategy', 'Team Matrix', 'Careers Log', 'Contact Center'] }
          ].map((col, idx) => (
            <div key={idx} className="col-span-1 lg:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400">{col.title}</h4>
              <ul className="space-y-2 text-slate-400 text-xs font-medium">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx} className="hover:text-white transition-colors cursor-pointer">{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-medium">
          <div className="flex flex-wrap items-center gap-4 justify-center sm:justify-start">
            <span>&copy; {new Date().getFullYear()} Litify, LLC. All Rights Reserved.</span>
            <span className="hover:underline cursor-pointer">Privacy Framework</span>
            <span className="hover:underline cursor-pointer">CA Disclosures</span>
          </div>
          
          {/* Static SVG icons to bypass lucide variant mismatches safely */}
          <div className="flex items-center gap-5 text-slate-400">
            <a href="#linkedin" className="hover:text-blue-400 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="#twitter" className="hover:text-blue-400 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}