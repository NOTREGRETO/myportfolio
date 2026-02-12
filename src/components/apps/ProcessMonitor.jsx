import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Server, Wifi } from 'lucide-react';

const ProcessMonitor = () => {
    const [cpuData, setCpuData] = useState(new Array(40).fill(10));
    const [ramUsage, setRamUsage] = useState(45);
    const [networkTraffic, setNetworkTraffic] = useState([]);
    
    // Simulate Data
    useEffect(() => {
        const interval = setInterval(() => {
            // CPU Wave
            setCpuData(prev => {
                const newData = [...prev.slice(1), Math.random() * 80 + 10];
                return newData;
            });
            
            // RAM Jitter
            setRamUsage(prev => Math.min(100, Math.max(20, prev + (Math.random() - 0.5) * 10)));
            
            // Network Logs
            const trafficTypes = ['GET /api/v1/status', 'POST /auth/login', 'SSH connection established', 'Analyzing packet fragmentation...', 'Handshake initiating...'];
            const newLog = trafficTypes[Math.floor(Math.random() * trafficTypes.length)];
            const time = new Date().toLocaleTimeString();
            
            setNetworkTraffic(prev => [`[${time}] ${newLog}`, ...prev.slice(0, 15)]);
        }, 800);
        
        return () => clearInterval(interval);
    }, []);
    
    return (
        <div className="h-full bg-black text-green-500 p-4 font-mono text-xs overflow-hidden flex flex-col gap-4 select-none">
            {/* CPU Graph */}
            <div className="border border-green-500/30 p-2 rounded relative h-32 bg-green-900/10">
                <div className="absolute top-2 left-2 flex items-center gap-2">
                     <Cpu className="w-4 h-4 animate-pulse" />
                     <span className="font-bold">CPU CORE UTILIZATION</span>
                </div>
                <div className="flex items-end h-full pt-6 gap-1">
                    {cpuData.map((val, i) => (
                        <div 
                            key={i} 
                            style={{ height: `${val}%` }} 
                            className="flex-1 bg-green-500 opacity-60 hover:opacity-100 transition-all"
                        ></div>
                    ))}
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 h-32">
                 {/* RAM Usage */}
                <div className="border border-green-500/30 p-4 rounded bg-green-900/10 flex flex-col justify-between">
                     <div className="flex items-center gap-2 mb-2">
                        <Server className="w-4 h-4" />
                        <span className="font-bold">MEMORY ALLOCATION</span>
                    </div>
                    <div className="w-full bg-green-900/30 h-4 rounded-full overflow-hidden border border-green-500/20">
                        <div 
                            className="h-full bg-green-500 transition-all duration-500 ease-out"
                            style={{ width: `${ramUsage}%` }}
                        ></div>
                    </div>
                    <div className="flex justify-between mt-2">
                        <span>USED: {Math.round(ramUsage * 0.16)} GB</span>
                        <span>TOTAL: 16 GB</span>
                    </div>
                </div>

                {/* Network Stats */}
                <div className="border border-green-500/30 p-4 rounded bg-green-900/10 flex flex-col items-center justify-center relative overflow-hidden">
                    <Wifi className="w-12 h-12 mb-2 text-green-400 animate-pulse" />
                    <span className="text-xl font-bold">{Math.floor(Math.random() * 500)} Mb/s</span>
                    <span className="text-green-500/50">ENCRYPTED TUNNEL</span>
                    
                    {/* Ping Animation */}
                    <div className="absolute inset-0 border-4 border-green-500/10 rounded-full animate-ping scale-0"></div>
                </div>
            </div>

            {/* Network Traffic Log */}
            <div className="flex-1 border border-green-500/30 p-2 rounded bg-black overflow-y-auto font-mono text-[10px]">
                <div className="sticky top-0 bg-black border-b border-green-500/20 mb-2 pb-1 font-bold text-green-300">
                    > NETWORK INTERCEPT LOG
                </div>
                {networkTraffic.map((log, i) => (
                    <div key={i} className="mb-0.5 opacity-80 hover:bg-green-500/20 cursor-default">
                        {log}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProcessMonitor;
