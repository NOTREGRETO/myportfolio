import React, { useState, useEffect } from 'react';
import { Wifi, Volume2, Battery, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useWindowManager } from '../windows/WindowManager';

const TopBar = () => {
  const [time, setTime] = useState(new Date());
  const { activeWorkspace, setActiveWorkspace, brightness, setBrightness } = useWindowManager();
  const [showQuickSettings, setShowQuickSettings] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="h-10 bg-[#0f111a] border-b border-[#2a2e3b] flex items-center justify-between px-6 select-none fixed top-0 w-full z-50 text-gray-300 text-base font-medium">
        {/* Workspaces */}
        <div className="flex space-x-2">
          {[1, 2, 3, 4].map(ws => (
              <div 
                  key={ws}
                  onClick={() => setActiveWorkspace(ws)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg cursor-pointer transition-all duration-200 ${activeWorkspace === ws ? 'bg-[#3b4252] text-white font-black shadow-[0_0_15px_rgba(59,66,82,0.5)] scale-110' : 'hover:bg-white/10 text-gray-400 hover:scale-105'}`}
              >
                  {ws}
              </div>
          ))}
        </div>

        {/* System Status */}
        <div className="flex items-center space-x-4">
          <div 
            className="flex items-center space-x-3 text-kali-accent px-2 py-0.5 rounded hover:bg-white/5 cursor-pointer transition-colors"
            onClick={() => setShowQuickSettings(!showQuickSettings)}
          >
             <Wifi className="w-4 h-4" />
             <Volume2 className="w-4 h-4" />
             <Lock className="w-4 h-4" />
          </div>
          <div className="font-bold text-gray-200 px-2 py-0.5 rounded hover:bg-white/5 cursor-pointer">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
          </div>
        </div>
      </div>

      {/* Quick Settings Dropdown */}
      <AnimatePresence>
      {showQuickSettings && (
        <>
            <div className="fixed inset-0 z-40" onClick={() => setShowQuickSettings(false)}></div>
            <motion.div 
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="fixed top-10 right-2 w-72 bg-[#1a1b26] border border-[#2a2e3b] rounded-xl shadow-2xl z-50 p-4 text-gray-200"
            >
                <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-sm">System</span>
                    <span className="text-xs text-gray-400">85% Battery</span>
                </div>
                
                {/* Volume Slider */}
                <div className="mb-4">
                    <div className="flex items-center justify-between text-xs mb-1 text-gray-400">
                        <span>Volume</span>
                        <span>80%</span>
                    </div>
                    <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden cursor-pointer group">
                        <div className="h-full bg-kali-accent w-[80%] group-hover:bg-blue-400 transition-colors"></div>
                    </div>
                </div>

                {/* Brightness Slider */}
                <div className="mb-4">
                    <div className="flex items-center justify-between text-xs mb-1 text-gray-400">
                        <span>Brightness</span>
                        <span>{brightness}%</span>
                    </div>
                    <div className="relative h-4 flex items-center">
                        <input 
                            type="range" 
                            min="20" 
                            max="100" 
                            value={brightness} 
                            onChange={(e) => setBrightness(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-gray-700 rounded-full appearance-none cursor-pointer accent-white"
                        />
                    </div>
                </div>

                {/* Toggles */}
                 <div className="grid grid-cols-3 gap-2 mt-2">
                    <div className="flex flex-col items-center p-3 rounded-lg bg-kali-accent text-black cursor-pointer hover:bg-blue-400 transition-colors">
                        <Wifi className="w-5 h-5 mb-1" />
                        <span className="text-[10px] font-bold">Wi-Fi</span>
                    </div>
                    <div className="flex flex-col items-center p-3 rounded-lg bg-[#2a2e3b] hover:bg-[#3b4252] cursor-pointer transition-colors border border-white/5">
                        <div className="w-5 h-5 mb-1 flex items-center justify-center font-bold text-sm">B</div>
                        <span className="text-[10px]">Bluetooth</span>
                    </div>
                    <div className="flex flex-col items-center p-3 rounded-lg bg-[#2a2e3b] hover:bg-[#3b4252] cursor-pointer transition-colors border border-white/5">
                        <Lock className="w-5 h-5 mb-1" />
                        <span className="text-[10px]">Lock</span>
                    </div>
                </div>
            </motion.div>
        </>
      )}
      </AnimatePresence>
    </>
  );
};

export default TopBar;
