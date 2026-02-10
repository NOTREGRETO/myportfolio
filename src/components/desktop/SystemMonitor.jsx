import React, { useState, useEffect } from 'react';

const SystemMonitor = () => {
    const [stats, setStats] = useState({ cpu: 12, ram: 24, netDown: 2.4, netUp: 0.1 });

    useEffect(() => {
        const interval = setInterval(() => {
            setStats({
                cpu: Math.floor(Math.random() * 40) + 10,
                ram: Math.floor(Math.random() * 15) + 30,
                netDown: (Math.random() * 5).toFixed(1),
                netUp: (Math.random() * 1).toFixed(1)
            });
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-72 glass-panel rounded-xl p-4 text-gray-300 font-mono text-xs select-none shadow-2xl border border-white/5 backdrop-blur-md">
            <div className="mb-5 flex justify-between items-center border-b border-gray-700/50 pb-2">
                <div className="font-bold text-kali-accent tracking-wider">SYSTEM_MONITOR</div>
                <div className="text-[10px] text-gray-500">v1.0.4</div>
            </div>
            
            <div className="space-y-4">
                {/* CPU */}
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-gray-400">CPU LOAD</span>
                        <span className={`font-bold ${stats.cpu > 40 ? 'text-red-400' : 'text-green-400'}`}>{stats.cpu}%</span>
                    </div>
                    <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden">
                        <div 
                            className={`h-full transition-all duration-500 ease-out rounded-full ${stats.cpu > 40 ? 'bg-red-500' : 'bg-green-500'}`} 
                            style={{width: `${stats.cpu}%`, boxShadow: `0 0 10px ${stats.cpu > 40 ? 'rgba(239, 68, 68, 0.5)' : 'rgba(34, 197, 94, 0.5)'}`}}
                        ></div>
                    </div>
                </div>

                 {/* RAM */}
                 <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-gray-400">MEMORY</span>
                        <span className="text-blue-400 font-bold">{stats.ram}%</span>
                    </div>
                    <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden">
                        <div 
                            className="bg-blue-500 h-full transition-all duration-500 ease-out rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                            style={{width: `${stats.ram}%`}}
                        ></div>
                    </div>
                    <div className="flex justify-end mt-1 text-[10px] text-gray-600">
                        4.2GB / 16.0GB
                    </div>
                </div>

                {/* Network */}
                <div className="p-2 bg-black/20 rounded-lg border border-white/5">
                    <div className="font-bold text-gray-400 mb-2 text-[10px] uppercase">Network Interface (eth0)</div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <div className="text-[9px] text-gray-500">DOWN</div>
                            <div className="text-white font-bold">{stats.netDown} MB/s</div>
                        </div>
                        <div className="text-right">
                             <div className="text-[9px] text-gray-500">UP</div>
                            <div className="text-white font-bold">{stats.netUp} MB/s</div>
                        </div>
                    </div>
                    
                    {/* Fake Graph */}
                     <div className="flex space-x-0.5 h-8 items-end w-full mt-2 opacity-60">
                        {[...Array(20)].map((_, i) => (
                            <div key={i} className="bg-kali-accent w-full rounded-t-sm" style={{height: `${Math.random() * 100}%`}}></div>
                        ))}
                     </div>
                </div>
            </div>
        </div>
    );
};
export default SystemMonitor;
