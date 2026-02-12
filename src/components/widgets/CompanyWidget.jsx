import React from "react";
import { motion } from "framer-motion";
import techsolacesLogo from '../../../image/TechsolaceLogo.png'; 
import { Briefcase, Globe, ShieldCheck } from "lucide-react";

export default function CompanyWidget() {
  return (
    <div className="w-full flex justify-center items-center px-6 py-2">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl relative group cursor-pointer"
      >
        {/* Animated Glow Backdrop */}
        <div className="relative bg-black/20 border border-white/5 p-5 rounded-2xl overflow-hidden backdrop-blur-md transition-colors hover:bg-black/30">
            
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

            <div className="relative z-10 flex items-center gap-5">
                {/* Logo Container */}
                <div className="relative">
                    <div className="absolute inset-0 bg-blue-500 blur-lg opacity-5 rounded-full group-hover:opacity-15 transition-opacity"></div>
                    <div className="relative w-16 h-16 bg-gradient-to-br from-zinc-900 to-black rounded-xl border border-zinc-700/50 flex items-center justify-center p-2 shadow-2xl group-hover:border-blue-500/50 transition-colors">
                        <img src={techsolacesLogo} alt="Techsolace" className="w-full h-full object-contain filter drop-shadow-[0_0_4px_rgba(59,130,246,0.1)]" />
                    </div>
                    {/* Status Dot */}
                    <div className="absolute -bottom-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-black box-content"></span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-1.5">
                     <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                                Active Mission
                            </span>
                        </div>
                        <motion.div 
                            whileHover={{ rotate: 90 }}
                            className="bg-zinc-900/50 p-1.5 rounded-lg border border-zinc-800 group-hover:border-blue-500/30 transition-colors"
                        >
                            <Globe size={14} className="text-zinc-500 group-hover:text-blue-400 transition-colors" />
                        </motion.div>
                     </div>
                     
                     <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-blue-400 transition-all duration-300">
                        Techsolace
                     </h3>
                     
                     <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                        <ShieldCheck size={12} className="text-blue-500" />
                        <span className="group-hover:text-blue-100 transition-colors">QA Tester / Cyber Security Engineer</span>
                     </div>
                </div>
            </div>

            {/* Decorative Corner Accents */}
            <div className="absolute top-0 right-0 p-3">
                <div className="w-2 h-2 border-t-2 border-r-2 border-blue-500/30 rounded-tr-sm"></div>
            </div>
            <div className="absolute bottom-0 left-0 p-3">
                <div className="w-2 h-2 border-b-2 border-l-2 border-blue-500/30 rounded-bl-sm"></div>
            </div>
        </div>
      </motion.div>
    </div>
  );
}
