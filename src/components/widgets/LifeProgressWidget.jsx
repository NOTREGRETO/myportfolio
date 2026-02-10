import React from 'react';
import { Activity, Clock } from 'lucide-react';

const LifeProgressWidget = ({ options = {} }) => {
  const { 
    birthDate = '1995-01-01',
    expectedAge = 80,
    title = 'BIO-MONITOR'
  } = options;

  const calculateProgress = () => {
    const today = new Date();
    const birth = new Date(birthDate);
    const end = new Date(birth);
    end.setFullYear(end.getFullYear() + expectedAge);

    const total = end - birth;
    const current = today - birth;
    const percentage = Math.min(100, Math.max(0, (current / total) * 100));

    const yearsPassed = today.getFullYear() - birth.getFullYear();
    const weeksPassed = Math.floor(current / (1000 * 60 * 60 * 24 * 7));
    const totalWeeks = Math.floor(total / (1000 * 60 * 60 * 24 * 7));

    return { percentage, yearsPassed, weeksPassed, totalWeeks };
  };

  const { percentage, yearsPassed, weeksPassed, totalWeeks } = calculateProgress();

  return (
    <div className="relative p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/5 shadow-2xl overflow-hidden transition-all duration-300 hover:border-blue-500/30 w-full max-w-full">
      {/* Bio Pulse Animation */}
      <div className="absolute top-4 right-6 flex items-center gap-2">
         <div className="flex gap-0.5 items-end h-3">
            {[1, 2, 3, 4, 3, 2, 1].map((h, i) => (
                <div 
                    key={i} 
                    className="w-0.5 bg-blue-500/60 animate-pulse" 
                    style={{ height: `${h * 20}%`, animationDelay: `${i * 0.1}s` }}
                ></div>
            ))}
         </div>
         <Activity className="w-3 h-3 text-blue-500/60" />
      </div>

      <h3 className="text-[10px] font-black mb-6 uppercase tracking-[0.2em] text-blue-400 opacity-80 flex items-center gap-2">
        <Clock className="w-3 h-3" />
        {title}
      </h3>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-[10px] font-bold mb-2 uppercase tracking-wider">
            <span className="text-gray-500">Uptime Progress</span>
            <span className="text-blue-400">{percentage.toFixed(2)}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
            <div 
              className="h-full bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400 rounded-full transition-all duration-1000 relative"
              style={{ width: `${percentage}%` }}
            >
                <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/20 blur-[2px]"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
             <div className="text-[9px] text-gray-500 uppercase font-black mb-1">Cycle Count</div>
             <div className="text-lg font-bold text-white leading-none">
                {yearsPassed} <span className="text-[10px] text-gray-600">/ {expectedAge}y</span>
             </div>
          </div>
          <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
             <div className="text-[9px] text-gray-500 uppercase font-black mb-1">Week Log</div>
             <div className="text-lg font-bold text-white leading-none">
                {weeksPassed} <span className="text-[10px] text-gray-600">/ {totalWeeks}</span>
             </div>
          </div>
        </div>
        
        <div className="pt-2 flex justify-center">
            <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[8px] text-blue-400 font-bold uppercase tracking-widest animate-pulse">
               Memory Optimized
            </span>
        </div>
      </div>
    </div>
  );
};

export default LifeProgressWidget;
