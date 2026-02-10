import React from 'react';
import { User, Shield, Briefcase, GraduationCap } from 'lucide-react';

const CVPreviewWidget = () => {
  return (
    <div className="flex flex-col gap-4 p-5 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/5 text-white w-full animate-fade-in group hover:border-blue-500/30 transition-all">
      <div className="flex items-center gap-3 border-b border-white/5 pb-3">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <User className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h3 className="text-sm font-black uppercase tracking-wider">Parth Arora</h3>
          <p className="text-[10px] text-gray-400 italic">Cyber Security Engineer</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-bold text-blue-400 uppercase tracking-tighter">
            <Shield className="w-3 h-3" />
            Core Focus
          </div>
          <p className="text-[11px] text-gray-300 leading-tight">Blue Team Operations & AI-Driven Defense Strategies.</p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-bold text-blue-400 uppercase tracking-tighter">
            <Briefcase className="w-3 h-3" />
            Current Role
          </div>
          <p className="text-[11px] text-gray-300 leading-tight">QA / Security Engineer @ Techsolaces</p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
            <div className="text-[9px] px-2 py-1 bg-white/5 rounded border border-white/5 text-center text-gray-400 font-bold uppercase">Wireshark</div>
            <div className="text-[9px] px-2 py-1 bg-white/5 rounded border border-white/5 text-center text-gray-400 font-bold uppercase">Nmap</div>
            <div className="text-[9px] px-2 py-1 bg-white/5 rounded border border-white/5 text-center text-gray-400 font-bold uppercase">Burp Suite</div>
            <div className="text-[9px] px-2 py-1 bg-white/5 rounded border border-white/5 text-center text-gray-400 font-bold uppercase">Linux</div>
        </div>
      </div>
      
      <div className="mt-2 text-center">
         <span className="text-[9px] text-blue-500 font-black animate-pulse uppercase tracking-widest">Double-click PDF to view full CV</span>
      </div>
    </div>
  );
};

export default CVPreviewWidget;
