import React, { useState, useEffect } from 'react';
import { Menu, Terminal as TermIcon, Folder, Globe, Cpu, Wifi, Volume2, Battery } from 'lucide-react';
import { useWindowManager } from '../windows/WindowManager';
import Terminal from '../apps/Terminal';
import Explorer from '../apps/Explorer';
import Browser from '../apps/Browser';

const Taskbar = ({ toggleStartMenu, startMenuOpen }) => {
  const [time, setTime] = useState(new Date());
  const { openWindow, windows, activeWindowId, focusWindow, minimizeWindow } = useWindowManager();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-10 bg-[#1f2229]/95 backdrop-blur-md border-t border-[#333] flex items-center justify-between px-2 select-none shadow-[0_-2px_10px_rgba(0,0,0,0.5)] z-50">
      <div className="flex items-center space-x-2">
        {/* Start Button */}
        <button 
          onClick={toggleStartMenu}
          className={`p-1.5 rounded-full hover:bg-white/10 ${startMenuOpen ? 'bg-white/15 ring-1 ring-white/20' : ''} transition-all outline-none`}
        >
            <img src="https://www.kali.org/images/kali-dragon-icon.svg" alt="Kali" className="w-5 h-5 drop-shadow-sm" />
        </button>

        {/* Workspaces */}
        <div className="flex space-x-1 mx-2">
            <div className="w-8 h-5 bg-[#3b4252] border border-kali-accent rounded-[2px] flex items-center justify-center text-[9px] text-white font-bold shadow-sm shadow-kali-accent/20 cursor-pointer">1</div>
            <div className="w-8 h-5 bg-[#2e3440] border border-gray-600 rounded-[2px] flex items-center justify-center text-[9px] text-gray-400 cursor-pointer hover:bg-white/5">2</div>
        </div>

        <div className="h-4 w-px bg-gray-600/50 mx-1"></div>
        
        {/* App Launchers */}
        <div className="flex space-x-1">
            <button 
                onClick={() => openWindow('terminal', 'Terminal Emulator', <Terminal />, TermIcon)}
                className="p-1.5 rounded hover:bg-white/10 transition-colors group relative" title="Terminal"
            >
            <TermIcon className="w-4 h-4 text-gray-300 group-hover:text-white" />
            </button>
            <button 
                onClick={() => openWindow('explorer', 'File Manager', <Explorer />, Folder)}
                className="p-1.5 rounded hover:bg-white/10 transition-colors group" title="Files"
            >
            <Folder className="w-4 h-4 text-gray-300 group-hover:text-blue-400" />
            </button>
            <button 
                onClick={() => openWindow('browser', 'Firefox ESR', <Browser />, Globe)}
                className="p-1.5 rounded hover:bg-white/10 transition-colors group" title="Browser"
            >
            <Globe className="w-4 h-4 text-gray-300 group-hover:text-orange-400" />
            </button>
        </div>
      </div>

      {/* Active Windows List */}
      <div className="flex-1 px-4 flex items-center space-x-1 overflow-x-auto scrollbar-hide">
        {windows.map(win => (
            <button
                key={win.id}
                onClick={() => win.isMinimized || activeWindowId !== win.id ? focusWindow(win.id) : minimizeWindow(win.id)}
                className={`flex items-center space-x-2 px-3 py-1 rounded-sm max-w-[160px] transition-all text-xs font-medium border-b-2
                    ${activeWindowId === win.id && !win.isMinimized 
                        ? 'bg-[#3b4252] text-white border-kali-accent shadow-sm' 
                        : 'text-gray-400 hover:bg-white/5 border-transparent hover:text-gray-200'}`}
            >
                {win.icon && <win.icon className="w-3.5 h-3.5 opacity-80" />}
                <span className="truncate">{win.title}</span>
            </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center space-x-3 px-2 text-xs font-medium text-gray-300">
        <div className="flex items-center space-x-3 hidden md:flex">
           <Cpu className="w-4 h-4 hover:text-kali-accent cursor-pointer" />
           <Wifi className="w-4 h-4 hover:text-kali-accent cursor-pointer" />
           <Volume2 className="w-4 h-4 hover:text-kali-accent cursor-pointer" />
           <Battery className="w-4 h-4 hover:text-kali-accent cursor-pointer" />
        </div>
        <div className="h-4 w-px bg-gray-600/50 hidden md:block"></div>
        <div className="flex flex-col items-end leading-none cursor-default">
            <span className="font-bold text-gray-200">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
            <span className="text-[10px] text-gray-500">{time.toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
        </div>
        <button className="p-1.5 hover:bg-white/10 rounded text-red-400">
            <img src="https://www.kali.org/images/kali-dragon-icon.svg" alt="" className="w-4 h-4 grayscale opacity-50" />
        </button>
      </div>
    </div>
  );
};

export default Taskbar;
