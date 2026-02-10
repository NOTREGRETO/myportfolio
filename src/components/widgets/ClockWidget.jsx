import React, { useState, useEffect } from 'react';

const ClockWidget = ({ options = {} }) => {
  const [time, setTime] = useState(new Date());
  const { 
    showSeconds = true, 
    hour12 = true, 
    fontSize = 'text-5xl',
    textColor = 'text-white',
    fontFamily = 'font-mono'
  } = options;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const parts = time.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: showSeconds ? '2-digit' : undefined,
      hour12: hour12
    }).split(' ');
    
    return {
      time: parts[0],
      ampm: parts[1] || ''
    };
  };

  const formatDate = () => {
    return time.toLocaleDateString([], {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const { time: timeStr, ampm } = formatTime();

  return (
    <div className={`relative group flex flex-col items-center justify-center p-8 rounded-2xl bg-black/80 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden transition-all duration-300 hover:border-blue-500/50 font-['Outfit']`}>
      {/* HUD Accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-blue-500/40"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-blue-500/40"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-blue-500/40"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-blue-500/40"></div>

      <div className="flex items-baseline gap-3">
        <div className="text-7xl font-black tracking-tight text-white leading-none">
          {timeStr}
        </div>
        {ampm && (
          <div className="text-xl font-bold text-blue-400 uppercase tracking-tighter self-end mb-1">
            {ampm}
          </div>
        )}
      </div>
      
      <div className="mt-4 text-sm text-blue-100/60 uppercase tracking-[0.4em] font-bold border-t border-white/5 pt-4 w-full text-center">
        {formatDate()}
      </div>

      
      {/* Scanning effect line */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-full w-full -translate-y-full group-hover:animate-scan pointer-events-none"></div>
    </div>
  );
};

export default ClockWidget;
