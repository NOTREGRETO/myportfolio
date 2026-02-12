import React, { useState } from 'react';
import { Monitor, Wifi, Lock, Users, Moon, Volume2, Image as ImageIcon, Upload } from 'lucide-react';
import { useWindowManager } from '../windows/WindowManager';

const Settings = () => {
  const { resolution, setResolution, wallpaper, setWallpaper } = useWindowManager();
  const [activeTab, setActiveTab] = useState('display');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('video/')) {
          const videoUrl = URL.createObjectURL(file);
          setWallpaper(videoUrl);
      } else {
          const reader = new FileReader();
          reader.onloadend = () => {
            setWallpaper(reader.result);
          };
          reader.readAsDataURL(file);
      }
    }
  };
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
    { id: 'appearance', label: 'Appearance', icon: ImageIcon },
    { id: 'network', label: 'Network', icon: Wifi },
    { id: 'sound', label: 'Sound', icon: Volume2 },
    { id: 'privacy', label: 'Privacy', icon: Lock },
    { id: 'users', label: 'Users', icon: Users },
  ];

  const wallpapers = [
    { name: 'Kali Default', id: 'default', preview: 'https://www.kali.org/images/kali-dragon-icon.svg' },
    { name: 'Abstract Black', id: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop', preview: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Cyberpunk', id: 'https://images.unsplash.com/photo-1605142859862-978be7eba909?q=80&w=2070&auto=format&fit=crop', preview: 'https://images.unsplash.com/photo-1605142859862-978be7eba909?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Tech Red', id: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop', preview: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Digital Rain', id: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop', preview: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop' }
  ];

  return (
    <div className="h-full flex bg-[#1e1e1e] text-gray-200 font-sans">
        {/* Sidebar */}
        <div className="w-48 bg-[#2d333b] p-4 flex flex-col space-y-2 border-r border-[#111]">
            <h2 className="text-xl font-bold mb-4 px-2">Settings</h2>
            <div className="relative">
                <input type="text" placeholder="Search..." className="w-full bg-[#181a1f] p-2 rounded text-sm mb-4 border border-gray-700 font-mono" />
            </div>
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-3 p-2 rounded text-left transition-colors ${activeTab === tab.id ? 'bg-kali-accent text-white shadow-lg' : 'hover:bg-white/5'}`}
                >
                    <tab.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{tab.label}</span>
                </button>
            ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto bg-[#0d1117]/50">
            <h1 className="text-2xl font-bold mb-6 capitalize">{activeTab}</h1>
            
            {activeTab === 'appearance' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                    <section>
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Desktop Wallpaper</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {wallpapers.map(wp => (
                                <div 
                                    key={wp.id}
                                    onClick={() => setWallpaper(wp.id)}
                                    className={`relative aspect-video rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${wallpaper === wp.id ? 'border-kali-accent scale-[1.02] shadow-xl' : 'border-transparent hover:border-gray-600'}`}
                                >
                                    <img src={wp.preview} alt={wp.name} className="w-full h-full object-cover" />
                                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-[10px] font-bold text-center">
                                        {wp.name}
                                    </div>
                                    {wallpaper === wp.id && (
                                        <div className="absolute top-2 right-2 bg-kali-accent rounded-full p-1 border border-white/20">
                                            <div className="w-2 h-2 bg-white rounded-full"></div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-[#2d333b] p-6 rounded-xl border border-white/5">
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Upload from System</h2>
                        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-700 rounded-lg p-8 hover:border-kali-accent transition-colors group relative overflow-hidden">
                            <input 
                                type="file" 
                                accept="image/*,video/mp4,video/webm" 
                                onChange={handleFileUpload}
                                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                            />
                            <div className="flex flex-col items-center space-y-3">
                                <div className="p-3 bg-gray-800 rounded-full group-hover:bg-kali-accent/20 transition-colors">
                                    <Upload className="w-6 h-6 text-gray-400 group-hover:text-kali-accent" />
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-bold text-gray-200">Click or drag media to upload</p>
                                    <p className="text-xs text-gray-500 mt-1">Supports Images & Videos (MP4, WEBM)</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-[#2d333b] p-6 rounded-xl border border-white/5">
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Custom Wallpaper URL</h2>
                        <div className="flex space-x-3">
                            <input 
                                type="text"
                                placeholder="Paste image URL here..."
                                className="flex-1 bg-[#181a1f] p-3 rounded-lg border border-gray-700 outline-none focus:border-kali-accent transition-colors text-sm font-mono"
                                onKeyDown={(e) => {
                                    if(e.key === 'Enter') setWallpaper(e.target.value);
                                }}
                            />
                            <button 
                                onClick={(e) => {
                                    const input = e.currentTarget.previousSibling;
                                    if(input.value) setWallpaper(input.value);
                                }}
                                className="bg-kali-accent px-6 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 transition-colors"
                            >
                                Set
                            </button>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-3 italic">* Support for high-res Unsplash or direct image URLs</p>
                    </section>
                </div>
            )}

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
