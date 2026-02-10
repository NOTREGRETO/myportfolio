import TechsolacesLogo from './TechsolacesLogo';
import { Shield, CheckCircle } from 'lucide-react';

const TechsolacesWidget = () => {
  return (
    <div className="w-full bg-black/40 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-3 shadow-[0_0_20px_rgba(30,58,138,0.15)] group hover:border-blue-500/40 transition-all duration-500">
      {/* Header with Logo Area */}
      <div className="flex items-center space-x-2.5 mb-2.5">
        <div className="w-10 h-10 bg-white/5 rounded-lg p-1 shadow-lg group-hover:scale-105 transition-transform duration-500 group-hover:bg-white/10">
          <TechsolacesLogo />
        </div>
        <div>
          <h3 className="text-xs font-black text-white leading-tight tracking-tight uppercase">TECHSOLACES</h3>
          <div className="flex items-center space-x-1.5 mt-0.5">
            <span className="px-1 py-0.5 bg-blue-500/10 border border-blue-500/30 rounded-[3px] text-[7px] font-bold text-blue-400 uppercase tracking-widest">Active Partner</span>
          </div>
        </div>
      </div>

      {/* Role Information */}
      <div className="space-y-1.5">
        <div className="p-2 bg-white/5 rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
          <div className="flex items-center space-x-2 mb-0.5">
            <Shield className="w-3 h-3 text-cyan-400" />
            <span className="text-[9px] font-bold text-gray-200 uppercase tracking-wide">Cyber Security Engineer</span>
          </div>
          <p className="text-[8px] text-gray-500 leading-tight font-medium pl-5 opacity-80">
            Secure architectures & penetration testing.
          </p>
        </div>

        <div className="p-2 bg-white/5 rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
          <div className="flex items-center space-x-2 mb-0.5">
            <CheckCircle className="w-3 h-3 text-blue-400" />
            <span className="text-[9px] font-bold text-gray-200 uppercase tracking-wide">QA Tester</span>
          </div>
          <p className="text-[8px] text-gray-500 leading-tight font-medium pl-5 opacity-80">
            Rigorous testing & system reliability.
          </p>
        </div>
      </div>

    </div>
  );
};

export default TechsolacesWidget;
