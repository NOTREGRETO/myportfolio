import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ClockWidget = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = () => {
        return time.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    };

    const formatDate = () => {
        return time.toLocaleDateString([], {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const timeStr = formatTime();
    const [hourMinSec, ampm] = timeStr.split(' '); // simple split for most locales

    return (
        <div className="w-full flex justify-center items-center px-6 py-2">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-4xl relative group"
            >
                <div className="relative bg-black/20 backdrop-blur-md border border-white/5 rounded-3xl p-6 overflow-hidden flex flex-col items-center justify-center gap-2 transition-colors hover:bg-black/30">
                    
                    {/* Cyber Grid Pattern - Subtle */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-20"></div>

                    {/* Time Display */}
                    <div className="relative z-10 flex items-baseline gap-2">
                        <h1 className="text-6xl font-black text-white tracking-tighter drop-shadow-[0_0_5px_rgba(59,130,246,0.3)] font-mono">
                            {hourMinSec}
                        </h1>
                        <span className="text-xl font-bold text-blue-500 uppercase tracking-widest self-end mb-2 drop-shadow-sm">
                            {ampm}
                        </span>
                    </div>

                    {/* Date Display */}
                    <div className="relative z-10 w-full flex items-center gap-4">
                         <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
                         <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] font-mono shadow-black drop-shadow-sm">
                             {formatDate()}
                         </p>
                         <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
                    </div>

                    {/* Corner Accents */}
                    <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-blue-500/50 rounded-tl-sm"></div>
                    <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-blue-500/50 rounded-br-sm"></div>
                </div>
            </motion.div>
        </div>
    );
};

export default ClockWidget;
