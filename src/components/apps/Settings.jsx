import React, { useState } from 'react';
import { Monitor, Wifi, Lock, Users, Moon, Volume2 } from 'lucide-react';
import { useWindowManager } from '../windows/WindowManager';

const Settings = () => {
  const { resolution, setResolution } = useWindowManager();
  const [activeTab, setActiveTab] = useState('display');
  // Local state for the dropdown selection before applying
  const [selectedResolution, setSelectedResolution] = useState(resolution);
  const [nightLight, setNightLight] = useState(false);
  const [volume, setVolume] = useState(75);
  const [privacy, setPrivacy] = useState({ location: true, camera: false, mic: true });

  const handleResolutionChange = (e) => {
      setSelectedResolution(e.target.value);
  };

  const applyResolution = () => {
      setResolution(selectedResolution);
      // Simulate flicker
      document.body.style.opacity = '0';
      setTimeout(() => {
          document.body.style.opacity = '1';
      }, 300);
  };

  const toggleNightLight = () => {
      setNightLight(!nightLight);
      document.body.classList.toggle('night-light');
  };

  const tabs = [
    { id: 'display', label: 'Display', icon: Monitor },
    { id: 'network', label: 'Network', icon: Wifi },
    { id: 'sound', label: 'Sound', icon: Volume2 },
    { id: 'privacy', label: 'Privacy', icon: Lock },
    { id: 'users', label: 'Users', icon: Users },
  ];

  return (
    <div className="h-full flex bg-[#1e1e1e] text-gray-200 font-sans">
        {/* Sidebar */}
        <div className="w-48 bg-[#2d333b] p-4 flex flex-col space-y-2 border-r border-[#111]">
            <h2 className="text-xl font-bold mb-4 px-2">Settings</h2>
            <div className="relative">
                <input type="text" placeholder="Search..." className="w-full bg-[#181a1f] p-2 rounded text-sm mb-4 border border-gray-700" />
            </div>
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-3 p-2 rounded text-left transition-colors ${activeTab === tab.id ? 'bg-[#3b4252] text-white' : 'hover:bg-white/5'}`}
                >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                </button>
            ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">
            <h1 className="text-2xl font-bold mb-6 capitalize">{activeTab}</h1>
            
            {activeTab === 'display' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="bg-[#2d333b] p-6 rounded-lg shadow-lg border border-white/5">
                        <label className="block mb-3 font-bold text-gray-200">Resolution</label>
                        <div className="flex space-x-4">
                            <select 
                                value={selectedResolution} 
                                onChange={handleResolutionChange}
                                className="bg-[#181a1f] p-2.5 rounded w-full border border-gray-700 focus:border-kali-accent outline-none transition-colors"
                            >
                                <option>1920 x 1080 (16:9)</option>
                                <option>1366 x 768 (16:9)</option>
                                <option>1280 x 1024 (5:4)</option>
                                <option>800 x 600 (4:3)</option>
                            </select>
                            <button 
                                onClick={applyResolution}
                                className="bg-kali-accent hover:bg-blue-600 text-white px-4 py-2 rounded font-medium transition-colors"
                            >
                                Apply
                            </button>
                        </div>
                    </div>

                    <div className="bg-[#2d333b] p-6 rounded-lg shadow-lg border border-white/5 flex items-center justify-between">
                        <div>
                            <span className="font-bold block text-gray-200">Night Light</span>
                            <span className="text-sm text-gray-400">Reduces blue light to relieve eye strain</span>
                        </div>
                        <div 
                            onClick={toggleNightLight}
                            className={`w-14 h-7 rounded-full relative cursor-pointer transition-colors ${nightLight ? 'bg-kali-accent' : 'bg-gray-600'}`}
                        >
                            <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all duration-300 shadow-md ${nightLight ? 'left-8' : 'left-1'}`}></div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'sound' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="bg-[#2d333b] p-6 rounded-lg shadow-lg border border-white/5">
                        <label className="block mb-4 font-bold text-gray-200">Output Volume</label>
                        <div className="flex items-center space-x-4">
                            <Volume2 className="text-gray-400" />
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={volume} 
                                onChange={(e) => setVolume(e.target.value)}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-kali-accent"
                            />
                            <span className="w-10 text-right font-mono">{volume}%</span>
                        </div>
                    </div>

                    <div className="bg-[#2d333b] p-6 rounded-lg shadow-lg border border-white/5 space-y-4">
                        <div>
                            <label className="block mb-2 font-bold text-gray-200">Output Device</label>
                            <select className="bg-[#181a1f] p-2.5 rounded w-full border border-gray-700 outline-none">
                                <option>System Speakers (High Definition Audio)</option>
                                <option>Headphones (Front Panel)</option>
                                <option>HDMI / DisplayPort</option>
                            </select>
                        </div>
                         <div>
                            <label className="block mb-2 font-bold text-gray-200">Input Device</label>
                            <select className="bg-[#181a1f] p-2.5 rounded w-full border border-gray-700 outline-none">
                                <option>Microphone (Rear Panel)</option>
                                <option>Headset Microphone</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'privacy' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="bg-[#2d333b] p-6 rounded-lg shadow-lg border border-white/5 space-y-6">
                        {['Location Services', 'Camera Access', 'Microphone Access'].map(perm => (
                            <div key={perm} className="flex items-center justify-between">
                                <span className="font-bold text-gray-200">{perm}</span>
                                <div 
                                    onClick={() => setPrivacy({...privacy, [perm.split(' ')[0].toLowerCase()]: !privacy[perm.split(' ')[0].toLowerCase()]})}
                                    className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${privacy[perm.split(' ')[0].toLowerCase()] ? 'bg-green-500' : 'bg-gray-600'}`}
                                >
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 shadow-md ${privacy[perm.split(' ')[0].toLowerCase()] ? 'left-7' : 'left-1'}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                     <div className="bg-[#2d333b] p-6 rounded-lg shadow-lg border border-white/5">
                        <h3 className="font-bold text-gray-200 mb-2">History</h3>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-400">Clear temporary files and usage history</span>
                            <button className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 border border-red-500/30 rounded transition-colors text-sm font-medium">Clear History</button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'network' && (
                <div className="space-y-4">
                     <div className="bg-[#2d333b] p-4 rounded-lg flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <Wifi className="text-green-400" />
                            <div>
                                <div className="font-bold">Wired Connection</div>
                                <div className="text-xs text-gray-400">Connected - 1000 Mb/s</div>
                            </div>
                        </div>
                        <button className="px-3 py-1 bg-gray-600 rounded">Configure</button>
                    </div>
                </div>
            )}
             {activeTab === 'users' && (
                <div className="bg-[#2d333b] p-4 rounded-lg flex items-center space-x-4">
                     <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
                        root
                     </div>
                     <div>
                         <div className="font-bold text-lg">Root Administrator</div>
                         <div className="text-sm text-gray-400">System Administrator</div>
                     </div>
                </div>
            )}
        </div>
    </div>
  );
};
export default Settings;
