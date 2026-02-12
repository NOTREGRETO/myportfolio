import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Draggable from 'react-draggable';
import TopBar from './TopBar';
import SideDock from './SideDock';
import StartMenu from './StartMenu';
import Window from '../windows/Window';
import { useWindowManager } from '../windows/WindowManager';
import TextEditor from '../apps/TextEditor';
import Explorer from '../apps/Explorer';
import { FileText, Trash2, User, Folder, MessageSquare, Bot, Search, LayoutGrid, X } from 'lucide-react';
import ContextMenu from './ContextMenu';
import Terminal from '../apps/Terminal';
import Settings from '../apps/Settings';
import WorldChat from '../apps/WorldChat';
import ClockWidget from '../widgets/ClockWidget';
import LifeProgressWidget from '../widgets/LifeProgressWidget';
import TechsolacesWidget from '../widgets/TechsolacesWidget';
import CyberWidget from '../widgets/CyberWidget';
import CompanyWidget from '../widgets/CompanyWidget';
import SocialsWidget from '../widgets/SocialsWidget';
import MiniClock from '../widgets/MiniClock';
import MatrixRain from '../system/MatrixRain';


const Desktop = () => {
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [widgetsOpen, setWidgetsOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);
  const { windows, openWindow, activeWorkspace, resolution, brightness, wallpaper, matrixMode, stealthMode } = useWindowManager();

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

  // Desktop Icons State
  const [desktopItems, setDesktopItems] = useState([
      { 
          id: 'home', 
          name: 'Home', 
          icon: 'https://img.icons8.com/3d-fluency/94/home.png', 
          type: 'image',
          action: () => openWindow('explorer', 'Home', <Explorer initialPath="/home/kali" />, Folder) 
      },
      { 
          id: 'projects', 
          name: 'Projects', 
          icon: 'https://img.icons8.com/3d-fluency/94/folder-invoices--v1.png', 
          type: 'image',
          action: () => openWindow('explorer', 'Projects', <Explorer initialPath="/home/kali/Desktop/Projects" />, Folder)
      },
      { 
          id: 'cv', 
          name: 'My CV', 
          icon: 'https://img.icons8.com/3d-fluency/94/folder-invoices--v1.png', 
          type: 'image',
          action: () => openWindow('explorer', 'My CV', <Explorer initialPath="/home/kali/Desktop/My CV" />, Folder)
      },
      { 
          id: 'trash', 
          name: 'Trash', 
          icon: 'https://img.icons8.com/3d-fluency/94/trash.png', 
          type: 'image',
          action: () => openWindow('trash', 'Trash', <Explorer initialPath="/trash" />, Trash2)
      }
  ]);

  const [activeItem, setActiveItem] = useState(null);

  const handleContextAction = (action) => {
      switch(action) {
          case 'open_terminal':
              openWindow('terminal', 'Terminal', <Terminal />, User);
              break;
          case 'create_folder':
              setDesktopItems(prev => [...prev, {
                  id: `folder-${Date.now()}`,
                  name: 'New Folder',
                  icon: Folder,
                  type: 'component',
                  action: () => openWindow(`folder-${Date.now()}`, 'New Folder', <Explorer initialPath="/home/kali/New Folder" />, Folder)
              }]);
              break;
          case 'create_file':
              setDesktopItems(prev => [...prev, {
                  id: `file-${Date.now()}`,
                  name: 'New File.txt',
                  icon: FileText,
                  type: 'component',
                  action: () => openWindow(`file-${Date.now()}`, 'New File.txt', <TextEditor />, FileText)
              }]);
              break;
          case 'delete':
              if (activeItem) {
                  setDesktopItems(prev => prev.filter(item => item.id !== activeItem));
                  setActiveItem(null); // Clear selection
              }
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
         {wallpaper !== 'default' ? (
             <div className="absolute inset-0 transition-all duration-700 ease-in-out">
                 {wallpaper.startsWith('blob:') || wallpaper.endsWith('.mp4') || wallpaper.endsWith('.webm') ? (
                    <video 
                        src={wallpaper} 
                        autoPlay 
                        loop 
                        muted 
                        className="w-full h-full object-cover"
                    />
                 ) : (
                    <img src={wallpaper} alt="wallpaper" className="w-full h-full object-cover" />
                 )}
                 <div className="absolute inset-0 bg-black/20"></div> {/* Subtle overlay */}
             </div>
         ) : (
             <>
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
             </>
         )}
      </div>

      {/* God Mode Matrix Rain Overlay */}
      {matrixMode && <MatrixRain color="#0F0" opacity={0.15} />}


      {/* Top Bar */}
      <TopBar />

      {/* Side Dock */}
      <SideDock toggleStartMenu={() => setStartMenuOpen(!startMenuOpen)} />

      {/* Desktop Icons Area */}
      <div className="absolute top-12 left-20 p-6 flex flex-col flex-wrap gap-8 h-[calc(100%-48px)] content-start z-10 w-fit">
        {desktopItems.map(item => (
             <div 
                key={item.id}
                className="w-24 flex flex-col items-center group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all text-center relative"
                onClick={item.action}
                onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setContextMenu({ x: e.clientX, y: e.clientY });
                    setActiveItem(item.id);
                }}
            >
                <div className="relative mb-3 transform transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-110">
                    {item.type === 'image' ? (
                        <img 
                            src={item.icon} 
                            alt={item.name} 
                            className={`w-14 h-14 relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] ${item.id === 'trash' ? 'grayscale group-hover:grayscale-0 transition-all' : ''}`}
                        />
                    ) : (
                         <item.icon className="w-12 h-12 text-blue-400 relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]" />
                    )}
                </div>
                <span className="text-[10px] text-white font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-[0.1em] uppercase opacity-70 group-hover:opacity-100 transition-opacity break-words w-full leading-tight">
                    {item.name}
                </span>
            </div>
        ))}
      </div>

      {/* Right Side Widgets Area - Portfolio Showcase */}
      {/* Right Side Widgets Area - Toggleable Drawer */}
      <div className="absolute top-16 right-8 z-20 flex flex-col items-end gap-4 h-[calc(100%-80px)] pointer-events-none">
          {/* Toggle Button (Mini Clock) */}
          <div className="pointer-events-auto">
              <button 
                  onClick={() => setWidgetsOpen(!widgetsOpen)}
                  className={`w-16 h-16 bg-black/20 backdrop-blur-md border border-white/5 rounded-2xl flex flex-col items-center justify-center text-gray-200 hover:text-white hover:bg-black/40 hover:border-blue-500/30 transition-all shadow-2xl overflow-hidden group ${widgetsOpen ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' : ''}`}
              >
                  {widgetsOpen ? (
                      <X className="w-6 h-6" />
                  ) : (
                      <MiniClock />
                  )}
              </button>
          </div>

          {/* Widget List (Others) */}
          <AnimatePresence>
            {widgetsOpen && (
                <motion.div 
                    initial={{ opacity: 0, x: 50, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 50, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "circOut" }}
                    className="w-[450px] pointer-events-auto overflow-y-auto pb-10 scrollbar-none flex flex-col gap-6"
                >
                    <CyberWidget />
                    <CompanyWidget />
                    <SocialsWidget />
                </motion.div>
            )}
          </AnimatePresence>
      </div>

      {/* Window Container - Respected Boundaries */}
      <div className="absolute top-10 left-16 right-0 bottom-0 z-30 pointer-events-none overflow-hidden">
        {windows.filter(w => w.workspaceId === activeWorkspace).map(window => (
            <Window key={window.id} window={window} />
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




      {/* Small World Chat Tab - Bottom Right */}
      <div className="fixed bottom-6 right-8 z-20 group">
          <button 
            onClick={() => openWindow('chat', 'KALI AI Agent', <WorldChat />, Bot)}
            className="flex items-center gap-3 bg-black/60 backdrop-blur-md border border-white/10 hover:border-kali-accent/50 p-2 px-4 rounded-xl transition-all hover:bg-kali-accent/10 shadow-2xl group active:scale-95"
          >
              <div className="relative">
                  <Bot className="w-5 h-5 text-kali-accent group-hover:scale-110 transition-transform" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_#22c55e]"></span>
              </div>
              <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] font-black text-white/50 tracking-tighter group-hover:text-white transition-colors">KALI AI AGENT</span>
                  <span className="text-[9px] font-bold text-kali-accent opacity-80 uppercase tracking-widest">Neural Link</span>
              </div>
          </button>
      </div>

      {/* Brightness Overlay */}
      <div 
        className="fixed inset-0 bg-black pointer-events-none z-[9999]" 
        style={{ opacity: (100 - brightness) / 100 }}
      ></div>

      {/* Stealth Mode Overlay (Windows 11 Simulation) */}
      {stealthMode && (
          <div className="absolute inset-0 z-[99999] bg-[#f3f3f3] text-black font-sans selection:bg-[#0078d4] selection:text-white cursor-default">
               {/* Windows Wallpaper */}
               <img 
                 src="https://images.unsplash.com/photo-1627916607164-7b6a4a6e87f7?q=80&w=2670&auto=format&fit=crop" 
                 alt="Windows 11" 
                 className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
               />
               
               {/* Windows Taskbar Mockup */}
               <div className="absolute bottom-0 w-full h-12 bg-[#f3f3f3]/85 backdrop-blur-xl flex items-center justify-center gap-2 border-t border-black/5 shadow-2xl z-50">
                   {/* Start Button */}
                   <div className="p-2 hover:bg-white/50 rounded-md transition-colors cursor-pointer active:scale-95 duration-100">
                       <img src="https://img.icons8.com/color/48/windows-11.png" className="w-6 h-6" alt="Start" />
                   </div>
                   {/* Search */}
                    <div className="p-2 hover:bg-white/50 rounded-md transition-colors cursor-pointer active:scale-95 duration-100">
                       <Search className="w-5 h-5 text-gray-600" />
                   </div>
                   {/* Taskbar Icons (Mock) */}
                   <div className="p-2 hover:bg-white/50 rounded-md transition-colors cursor-pointer active:scale-95 duration-100">
                       <img src="https://img.icons8.com/color/48/microsoft-edge-new.png" className="w-6 h-6" alt="Edge" />
                   </div>
                   <div className="p-2 hover:bg-white/50 rounded-md transition-colors cursor-pointer active:scale-95 duration-100">
                       <img src="https://img.icons8.com/fluency/48/mail.png" className="w-6 h-6" alt="Mail" />
                   </div>
               </div>

               {/* Desktop Icons (Mock) */}
               <div className="absolute top-4 left-4 flex flex-col gap-2 text-xs text-white drop-shadow-md text-center items-center font-medium">
                  <div className="w-20 hover:bg-white/10 p-2 border border-transparent hover:border-white/10 rounded cursor-pointer transition-colors">
                      <img src="https://img.icons8.com/color/48/recycle-bin.png" className="w-10 h-10 mx-auto mb-1" />
                      <span>Recycle Bin</span>
                  </div>
                  <div className="w-20 hover:bg-white/10 p-2 border border-transparent hover:border-white/10 rounded cursor-pointer transition-colors">
                      <img src="https://img.icons8.com/color/48/microsoft-edge-new.png" className="w-10 h-10 mx-auto mb-1" />
                      <span>Microsoft Edge</span>
                  </div>
               </div>

                {/* Clock on Taskbar */}
               <div className="absolute bottom-0 right-0 h-12 flex items-center px-4 gap-4 text-xs text-gray-800 z-50">
                    <div className="flex flex-col items-end leading-tight cursor-default">
                        <span>{new Date().toLocaleTimeString([], {hour: 'numeric', minute:'2-digit'})}</span>
                        <span>{new Date().toLocaleDateString()}</span>
                    </div>
               </div>
          </div>
      )}


    </div>
  );
};

export default Desktop;
