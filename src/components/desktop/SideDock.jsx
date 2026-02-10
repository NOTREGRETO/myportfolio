import { Terminal as TermIcon, Folder, Globe, Search, Code, Shield, Wifi, Settings as SettingsIcon, Layout } from 'lucide-react';
import { useWindowManager } from '../windows/WindowManager';
import Terminal from '../apps/Terminal';
import Explorer from '../apps/Explorer';
import Browser from '../apps/Browser';
import Settings from '../apps/Settings';
import TextEditor from '../apps/TextEditor';
import WidgetCenter from '../apps/WidgetCenter';

const SideDock = ({ toggleStartMenu }) => {
  const { openWindow, windows, activeWindowId, minimizeWindow, restoreWindow, focusWindow } = useWindowManager();

  const handleAppClick = (app) => {
      const appWindows = windows.filter(w => w.appId === app.id);
      
      if (appWindows.length > 0) {
          const activeInstance = appWindows.find(w => w.id === activeWindowId);
          
          if (activeInstance) {
              minimizeWindow(activeInstance.id);
          } else {
              const targetWindow = appWindows[appWindows.length - 1];
              if (targetWindow.isMinimized) {
                  restoreWindow(targetWindow.id);
              } else {
                  focusWindow(targetWindow.id);
              }
          }
      } else {
          openWindow(app.id, app.title, app.component, app.icon);
      }
  };

  const apps = [
    { id: 'terminal', title: 'Terminal', icon: 'https://img.icons8.com/fluency/96/console.png', component: <Terminal /> },
    { id: 'browser', title: 'Firefox', icon: 'https://img.icons8.com/color/96/firefox.png', component: <Browser /> },
    { id: 'explorer', title: 'Files', icon: 'https://img.icons8.com/fluency/96/folder-invoices.png', component: <Explorer /> },
    { id: 'code', title: 'VS Code', icon: 'https://img.icons8.com/color/96/visual-studio-code-2019.png', component: <TextEditor content="// Welcome to VS Code\n// This runs locally!" /> },
    { id: 'settings', title: 'Settings', icon: 'https://img.icons8.com/fluency/96/settings.png', component: <Settings /> },
  ];



  return (
    <div className="fixed left-0 top-8 bottom-0 w-16 bg-[#0f111a] border-r border-[#2a2e3b] z-40 flex flex-col items-center py-4 shadow-xl">
      <div className="flex flex-col space-y-4 w-full items-center">
          {apps.map(app => (
              <button
                  key={app.id}
                  onClick={() => handleAppClick(app)}
                  className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-white/10 transition-all relative group overflow-hidden"
                  aria-label={app.title}
              >
                  {/* Icon Fallback (Initial) */}
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-black text-gray-500 bg-white/5 opacity-50 group-hover:opacity-100 uppercase tracking-tighter">
                      {app.title.charAt(0)}
                  </div>

                  <img 
                    src={app.icon} 
                    alt="" 
                    className="w-8 h-8 relative z-10 opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" 
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  
                  {/* Tooltip - Appears on right */}
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 bg-[#1e1e1e] px-3 py-1.5 rounded-md text-xs font-medium text-white opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-all duration-200 shadow-lg border border-white/10 z-50">
                      {app.title}
                      {/* Arrow */}
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-1 w-2 h-2 bg-[#1e1e1e] rotate-45 border-l border-b border-white/10"></div>
                  </div>
                  
                  {/* Active Indicator dot - visible if app is open */}
                  {windows.some(w => w.appId === app.id) && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#00f2ff] rounded-r-full shadow-[0_0_10px_rgba(0,242,255,0.8)]"></div>
                  )}
              </button>
          ))}
      </div>

      <div className="flex-1"></div>

      {/* App Grid / Start Button */}
      <button 
        onClick={toggleStartMenu}
        className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all mb-2 cursor-pointer"
        title="Show Applications"
      >
          <img src="https://www.kali.org/images/kali-dragon-icon.svg" alt="Kali" className="w-7 h-7" />
      </button>
    </div>
  );
};

export default SideDock;
