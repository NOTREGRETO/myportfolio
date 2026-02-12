import React, { useState } from 'react';
import { Search, Terminal as TermIcon, Folder, Globe, Settings as SettingsIcon, Lock, LogOut, Shield, Wifi, Database, Key, Eye, Ghost, Layout, Activity, Network } from 'lucide-react';
import { useWindowManager } from '../windows/WindowManager';
import Terminal from '../apps/Terminal';
import Explorer from '../apps/Explorer';
import Browser from '../apps/Browser';
import Settings from '../apps/Settings';
import WidgetCenter from '../apps/WidgetCenter';
import ProcessMonitor from '../apps/ProcessMonitor';
import NeuralLink from '../apps/NeuralLink';
import { motion } from 'framer-motion';

const StartMenu = ({ onClose, onLogout, onLock }) => {
  const { openWindow, setStealthMode } = useWindowManager();
  const [selectedCategory, setSelectedCategory] = useState('All Applications');
  const [searchQuery, setSearchQuery] = useState('');

  const handleLaunch = (appId, title, component, icon) => {
    openWindow(appId, title, component, icon);
    if (onClose) onClose();
  };

  const apps = [
      { id: 'terminal', title: 'Terminal', icon: TermIcon, color: 'text-gray-400 group-hover:text-green-400', component: <Terminal />, category: 'System' },
      { id: 'browser', title: 'Firefox', icon: Globe, color: 'text-gray-400 group-hover:text-orange-400', component: <Browser />, category: 'Web Apps' },
      { id: 'explorer', title: 'Files', icon: Folder, color: 'text-gray-400 group-hover:text-blue-400', component: <Explorer />, category: 'System' },
      { id: 'metasploit', title: 'Metasploit', icon: Shield, color: 'text-gray-400 group-hover:text-blue-500', component: <Terminal initialCommand='msfconsole' />, category: 'Vulnerability' },

      { id: 'airmon', title: 'Airmon-ng', icon: Wifi, color: 'text-gray-400 group-hover:text-red-500', component: <Terminal initialCommand='echo "Scanning wireless networks..."' />, category: 'Wireless' },
      { id: 'nmap', title: 'Nmap', icon: Eye, color: 'text-gray-400 group-hover:text-blue-300', component: <Terminal initialCommand='nmap -v' />, category: 'Information' },
      { id: 'burpsuite', title: 'Burp Suite', icon: Ghost, color: 'text-gray-400 group-hover:text-orange-500', component: <Terminal initialCommand='burpsuite' />, category: 'Web Apps' },
      { id: 'sqlmap', title: 'sqlmap', icon: Database, color: 'text-gray-400 group-hover:text-yellow-500', component: <Terminal initialCommand='sqlmap --wizard' />, category: 'Database' },
      { id: 'john', title: 'John the Ripper', icon: Key, color: 'text-gray-400 group-hover:text-red-400', component: <Terminal initialCommand='john --test' />, category: 'Password Attacks' },
      { id: 'monitor', title: 'Process Monitor', icon: Activity, color: 'text-gray-400 group-hover:text-green-500', component: <ProcessMonitor />, category: 'System' },
      { id: 'neural', title: 'Neural Link', icon: Network, color: 'text-gray-400 group-hover:text-green-400', component: <NeuralLink />, category: 'System' },
  ];


  const categories = ['All Applications', 'System', 'Information', 'Vulnerability', 'Web Apps', 'Database', 'Password Attacks', 'Wireless'];

  const filteredApps = apps.filter(app => {
      const matchesCategory = selectedCategory === 'All Applications' || app.category === selectedCategory;
      const matchesSearch = app.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
  });

  return (
    <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.15 }}
        className="w-[700px] h-[500px] glass rounded-xl flex overflow-hidden text-gray-100 shadow-2xl border border-white/10 origin-bottom-left"
        data-lenis-prevent
    >
        {/* Sidebar Actions */}
        <div className="w-16 bg-black/40 flex flex-col items-center py-6 space-y-6 border-r border-white/5 backdrop-blur-sm z-20">
            <button className="p-2.5 rounded-lg bg-blue-600/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <img src="https://www.kali.org/images/kali-dragon-icon.svg" className="w-6 h-6" alt="Kali" />
            </button>
            <div className="flex-1 w-full flex flex-col items-center space-y-4 pt-4">
               {/* Quick Actions */}
            </div>
            <button 
                onClick={() => handleLaunch('settings', 'Settings', <Settings />, SettingsIcon)}
                className="p-3 rounded-xl hover:bg-white/10 transition-all text-gray-400 hover:text-white" title="Settings"
            >
                <SettingsIcon className="w-5 h-5" />
            </button>
            <button onClick={onLock} className="p-3 rounded-xl hover:bg-white/10 transition-all text-gray-400 hover:text-white" title="Lock">
                <Lock className="w-5 h-5" />
            </button>
            <button onClick={() => setStealthMode(prev => !prev)} className="p-3 rounded-xl hover:bg-white/10 transition-all text-gray-400 hover:text-white" title="Stealth Mode">
                <Ghost className="w-5 h-5" />
            </button>
            <button onClick={onLogout} className="p-3 rounded-xl hover:bg-white/10 transition-all text-red-400 hover:text-red-300 hover:bg-red-500/10" title="Logout">
                <LogOut className="w-5 h-5" />
            </button>
        </div>

        {/* Categories List */}
        <div className="w-56 bg-black/30 border-r border-white/5 p-4 flex flex-col space-y-1 overflow-y-auto">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-2 mt-2">Categories</div>
            {categories.map(cat => (
                <button 
                    key={cat} 
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm transition-all duration-200 truncate flex items-center justify-between group
                        ${selectedCategory === cat ? 'bg-kali-accent/20 text-white font-medium border border-kali-accent/30 shadow-sm' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}
                    `}
                >
                    <span>{cat}</span>
                    {selectedCategory === cat && <div className="w-1.5 h-1.5 rounded-full bg-kali-accent animate-pulse"></div>}
                </button>
            ))}
        </div>

        {/* Main Grid */}
        <div className="flex-1 flex flex-col p-6 bg-gradient-to-br from-[#0d1117] to-black/60 relative">           
            {/* Search */}
            <div className="relative mb-6 group shrink-0">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500 group-focus-within:text-kali-accent transition-colors" />
                <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Type to search..." 
                    className="w-full bg-black/30 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-kali-accent/50 focus:bg-black/50 transition-all text-white placeholder-gray-600 shadow-inner"
                    autoFocus
                />
            </div>

            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 flex justify-between items-center">
                <span>{selectedCategory === 'All Applications' ? 'Pinned Apps' : selectedCategory}</span>
                <span className="bg-white/5 px-2 py-0.5 rounded text-[10px]">{filteredApps.length}</span>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                <div className="grid grid-cols-3 gap-3 pb-4">
                    {filteredApps.map(app => (
                        <button 
                            key={app.id}
                            onClick={() => handleLaunch(app.id, app.title, app.component, app.icon)}
                            className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#161b22] hover:bg-[#1f242c] border border-white/5 hover:border-white/20 transition-all group active:scale-95 shadow-sm"
                        >
                            <app.icon className={`w-8 h-8 ${app.color} mb-3 transition-transform group-hover:scale-110 duration-200`} />
                            <span className="text-xs text-center font-medium text-gray-300 group-hover:text-white truncate w-full">{app.title}</span>
                        </button>
                    ))}
                    {filteredApps.length === 0 && (
                        <div className="col-span-3 flex flex-col items-center justify-center py-10 text-gray-500 opacity-60">
                            <span className="text-xs">No applications found</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </motion.div>
  );
};

export default StartMenu;
