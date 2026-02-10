import React, { useState } from 'react';
import TopBar from './TopBar';
import SideDock from './SideDock';
import StartMenu from './StartMenu';
import Window from '../windows/Window';
import { useWindowManager } from '../windows/WindowManager';
import SystemMonitor from './SystemMonitor';
import TextEditor from '../apps/TextEditor';
import Explorer from '../apps/Explorer';
import { FileText, Trash2, User, Folder } from 'lucide-react';
import ContextMenu from './ContextMenu';
import Terminal from '../apps/Terminal';
import Settings from '../apps/Settings';
import ClockWidget from '../widgets/ClockWidget';
import LifeProgressWidget from '../widgets/LifeProgressWidget';
import TechsolacesWidget from '../widgets/TechsolacesWidget';


const Desktop = () => {
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);
  const { windows, openWindow, activeWorkspace, resolution, brightness } = useWindowManager();

  // Resolution Scale Logic
  const getScale = () => {
      switch(resolution) {
          case '1366 x 768 (16:9)': return 1.1;
          case '1280 x 1024 (5:4)': return 1.15;
          case '800 x 600 (4:3)': return 1.25;
          default: return 1;
      }
  };
  const scale = getScale();

  const handleDesktopClick = () => {
    if (startMenuOpen) setStartMenuOpen(false);
    if (contextMenu) setContextMenu(null);
  };

  const handleContextMenu = (e) => {
      e.preventDefault();
      setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleContextAction = (action) => {
      switch(action) {
          case 'open_terminal':
              openWindow('terminal', 'Terminal', <Terminal />, User);
              break;
          case 'create_folder':
              // Logic to create folder (UI feedback only for now)
              console.log("Create folder");
              break;
          case 'settings':
              openWindow('settings', 'Settings', <Settings />, FileText);
              break;
          case 'change_bg':
               openWindow('settings', 'Settings', <Settings />, FileText);
               break;
          default:
              break;
      }
  };

  return (
    <div 
      className="relative h-full w-full bg-[#0d1117] overflow-hidden font-sans text-gray-200"
      onClick={handleDesktopClick}
      onContextMenu={handleContextMenu}
      style={{ 
          transform: `scale(${scale})`, 
          transformOrigin: 'center center',
          width: `${100/scale}%`,
          height: `${100/scale}%`,
          position: 'absolute',
          left: `${(100 - (100/scale))/2}%`,
          top: `${(100 - (100/scale))/2}%`,
      }}
    >
      {/* 3D Dark Background matching the reference */}
      <div className="absolute inset-0 z-0 bg-black">
         {/* Base dark layer */}
         <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
         
         {/* Abstract Waves/Terrain (CSS Approximation) */}
         <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-blue-900/10 to-transparent"></div>
         
         {/* The Dragon Ring (Approximated with large central overlay) */}
         <div className="absolute inset-0 flex items-center justify-center opacity-100 pointer-events-none">
             <div className="relative w-[600px] h-[600px]">
                 {/* Ring Glow */}
                 <div className="absolute inset-0 rounded-full bg-blue-500/5 blur-[100px]"></div>
                 {/* Dragon Image Central */}
                 <img 
                    src="https://www.kali.org/images/kali-dragon-icon.svg" 
                    alt="Kali Dragon" 
                    className="w-full h-full object-contain filter drop-shadow-[0_0_30px_rgba(255,255,255,0.1)] opacity-20"
                 />
             </div>
         </div>
      </div>

      {/* Top Bar */}
      <TopBar />

      {/* Side Dock */}
      <SideDock toggleStartMenu={() => setStartMenuOpen(!startMenuOpen)} />

      {/* Desktop Icons Area - Adjusted for Fixed Dock */}
      <div className="absolute top-12 left-20 p-6 flex flex-col flex-wrap gap-8 h-[calc(100%-48px)] content-start z-10 w-fit">
        {/* Home Icon */}
         <div 
            className="w-24 flex flex-col items-center group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all text-center relative"
            onClick={() => openWindow('explorer', 'Home', <Explorer initialPath="/home/kali" />, Folder)}
        >
            <div className="relative mb-3 transform transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-110 perspective-1000">
                {/* 3D Realistic Shadow */}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/40 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <img 
                    src="https://img.icons8.com/3d-fluency/94/home.png" 
                    alt="Home" 
                    className="w-14 h-14 relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://img.icons8.com/fluency/96/home.png"; }}
                />
                
                {/* Glass Reflection Overlay */}
                <div className="absolute inset-0 z-20 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 rounded-full transition-opacity pointer-events-none"></div>
            </div>
            <span className="text-[10px] text-white font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-[0.1em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">Home</span>
        </div>

        {/* Projects Icon */}
         <div 
            className="w-24 flex flex-col items-center group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all text-center relative"
            onClick={() => openWindow('explorer', 'Projects', <Explorer initialPath="/home/kali/Desktop/Projects" />, Folder)}
        >
            <div className="relative mb-3 transform transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-110">
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/40 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img 
                    src="https://img.icons8.com/3d-fluency/94/folder-invoices--v1.png" 
                    alt="Projects" 
                    className="w-14 h-14 relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://img.icons8.com/fluency/96/folder-invoices.png"; }}
                />
                <div className="absolute inset-0 z-20 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 rounded-full transition-opacity pointer-events-none"></div>
            </div>
            <span className="text-[10px] text-white font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-[0.1em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">Projects</span>
        </div>

        {/* CV Folder Icon */}
         <div 
            className="w-24 flex flex-col items-center group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all text-center relative"
            onClick={() => openWindow('explorer', 'My CV', <Explorer initialPath="/home/kali/Desktop/My CV" />, Folder)}
        >
            <div className="relative mb-3 transform transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-110">
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/40 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img 
                    src="https://img.icons8.com/3d-fluency/94/resume.png" 
                    alt="My CV" 
                    className="w-14 h-14 relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://img.icons8.com/fluency/96/resume.png"; }}
                />
                <div className="absolute inset-0 z-20 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 rounded-full transition-opacity pointer-events-none"></div>
            </div>
            <span className="text-[10px] text-white font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-[0.1em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">My CV</span>
        </div>

        {/* Trash Icon */}
         <div 
            className="w-24 flex flex-col items-center group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all text-center relative"
            onClick={() => openWindow('trash', 'Trash', <Explorer initialPath="/trash" />, Trash2)}
        >
            <div className="relative mb-3 transform transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-110">
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/40 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img 
                    src="https://img.icons8.com/3d-fluency/94/trash.png" 
                    alt="Trash" 
                    className="w-14 h-14 relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] grayscale group-hover:grayscale-0 transition-all"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://img.icons8.com/fluency/96/trash.png"; }}
                />
                <div className="absolute inset-0 z-20 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 rounded-full transition-opacity pointer-events-none"></div>
            </div>
            <span className="text-[10px] text-white font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-[0.1em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">Trash</span>
        </div>
      </div>



      {/* Windows Layer - adjusted right margin to avoid widget overlap */}
      <div className="absolute top-10 left-20 right-5 bottom-0 z-20 pointer-events-none overflow-hidden">
        {windows.filter(w => w.workspaceId === activeWorkspace).map(window => (
            <div key={window.id} className="pointer-events-auto absolute inset-0">
                <Window window={window} />
            </div>
        ))}
      </div>

      {/* Start Menu Layer - Centered Overlay */}
      {startMenuOpen && (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={() => setStartMenuOpen(false)} 
        >
          <div onClick={(e) => e.stopPropagation()}>
            <StartMenu 
                onClose={() => setStartMenuOpen(false)} 
                onLock={() => alert("System Locked (Simulation)")}
                onLogout={() => window.location.reload()}
            />
          </div>
        </div>
      )}

      {/* Context Menu */}
      {contextMenu && (
          <ContextMenu 
            x={contextMenu.x} 
            y={contextMenu.y} 
            onClose={() => setContextMenu(null)}
            onAction={handleContextAction}
          />
      )}




      {/* Brightness Overlay */}
      <div 
        className="fixed inset-0 bg-black pointer-events-none z-[9999]" 
        style={{ opacity: (100 - brightness) / 100 }}
      ></div>


    </div>
  );
};

export default Desktop;
