import React from 'react';
import { Layout, Globe, Star, ExternalLink } from 'lucide-react';

const ProjectPreviewWidget = () => {
  const projects = [
    { name: 'PixelMoviies', desc: 'Secure Web App Deployment', color: 'text-purple-400' },
    { name: 'WinoraaGlobal', desc: 'Corporate Digital Infrastructure', color: 'text-cyan-400' },
  ];

  return (
    <div className="flex flex-col gap-4 p-5 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/5 text-white w-full animate-fade-in group hover:border-blue-500/30 transition-all">
      <div className="flex items-center gap-3 border-b border-white/5 pb-3">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Layout className="w-5 h-5 text-blue-400" />
        </div>
        <h3 className="text-sm font-black uppercase tracking-wider">Project Portfolio</h3>
      </div>

      <div className="space-y-4">
        {projects.map((p, i) => (
          <div key={i} className="group/item relative p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
            <div className="flex justify-between items-start mb-1">
              <h4 className={`text-xs font-black uppercase tracking-tight ${p.color}`}>{p.name}</h4>
              <Star className="w-3 h-3 text-yellow-500/50" />
            </div>
            <p className="text-[10px] text-gray-400 leading-tight">{p.desc}</p>
            <div className="absolute top-2 right-2 opacity-0 group-hover/item:opacity-100 transition-opacity">
               <ExternalLink className="w-3 h-3 text-blue-400" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 p-2 bg-blue-500/10 border border-blue-500/20 rounded text-[9px] text-blue-400 font-bold uppercase tracking-widest text-center">
        Deployment Status: Active
      </div>
    </div>
  );
};

export default ProjectPreviewWidget;
