import React, { useState, useEffect } from "react";
import { Terminal, Shield, Zap, Briefcase, Activity, Code, Bug, Lock, Server } from "lucide-react";
import { motion } from "framer-motion";

export default function CyberWidget() {
  return (
    <div className="w-full flex justify-center items-center py-2 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} 
        className="w-full max-w-4xl relative group"
      >
        <div className="relative bg-black/20 backdrop-blur-md border border-white/5 rounded-[18px] overflow-hidden transition-colors hover:bg-black/30">
             
           {/* Cyber Grid Background */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-20"></div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

          <div className="p-8 relative z-10 flex flex-col gap-8">
            
            {/* Header / Identity Section */}
            <div className="flex flex-col items-center text-center gap-1">
               <motion.div 
                 initial={{ y: -20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.2 }}
                 className="relative mb-2"
               >
                   <h1 className="text-5xl font-black text-white font-mono tracking-tighter drop-shadow-[0_0_5px_rgba(59,130,246,0.3)]">
                     PARTH
                   </h1>
                   <div className="absolute -right-6 -top-2">
                       <span className="flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                        </span>
                   </div>
               </motion.div>
               
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-2 mb-4"
                >
                    <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-blue-500"></div>
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-cyan-300 drop-shadow-md">Elite Operator</span>
                    <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-blue-500"></div>
                </motion.div>

                <div className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 flex items-center gap-2 backdrop-blur-md">
                   <Shield size={12} className="text-indigo-400" />
                   <span className="text-xs font-medium text-gray-300">Cybersecurity Analyst & Pentester</span>
                </div>
            </div>

            {/* Stats Hologram Display */}
            <div className="grid grid-cols-3 gap-4">
                <StatBox label="Reports" value="50+" icon={<Terminal size={18} />} gradient="from-blue-500 to-cyan-400" delay={0.4} />
                <StatBox label="Tools" value="20+" icon={<Briefcase size={18} />} gradient="from-violet-500 to-fuchsia-400" delay={0.5} />
                <StatBox label="Years Exp." value="2+" icon={<Activity size={18} />} gradient="from-emerald-400 to-teal-400" delay={0.6} />
            </div>

            {/* Skills Matrix */}
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <div className="h-[1px] flex-1 bg-white/10"></div>
                     <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                        <Zap size={10} className="text-yellow-500 fill-yellow-500" />
                        Skills Matrix
                     </h3>
                    <div className="h-[1px] flex-1 bg-white/10"></div>
                </div>
                
                <div className="flex flex-wrap justify-center gap-2">
                    <SkillBadge name="Web Pentesting" icon={<GlobeIcon />} color="blue" />
                    <SkillBadge name="Bug Bounty" icon={<Bug size={10} />} color="red" />
                    <SkillBadge name="Kali Linux" icon={<Terminal size={10} />} color="cyan" />
                    <SkillBadge name="Network Security" icon={<Server size={10} />} color="violet" />
                    <SkillBadge name="OSINT" icon={<Lock size={10} />} color="green" />
                </div>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StatBox({ label, value, icon, gradient, delay }) {
    return (
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="relative overflow-hidden bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center justify-center group"
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
            <div className={`text-transparent bg-clip-text bg-gradient-to-br ${gradient} mb-2 drop-shadow-sm`}>
                {React.cloneElement(icon, { className: "w-5 h-5 text-current" })}
            </div>
            <div className="text-2xl font-black text-white tracking-tight mb-0.5">{value}</div>
            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{label}</div>
        </motion.div>
    );
}

function SkillBadge({ name, icon, color }) {
    const colorMap = {
        blue: "text-blue-400 border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20",
        red: "text-red-400 border-red-500/30 bg-red-500/10 hover:bg-red-500/20",
        cyan: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20",
        violet: "text-violet-400 border-violet-500/30 bg-violet-500/10 hover:bg-violet-500/20",
        green: "text-green-400 border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20",
    };

    return (
        <motion.div 
            whileHover={{ scale: 1.05 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${colorMap[color]} transition-colors cursor-crosshair`}
        >
            <span className="opacity-70">{icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-wide">{name}</span>
        </motion.div>
    )
}

function GlobeIcon() {
    return (
         <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></svg>
    )
}
