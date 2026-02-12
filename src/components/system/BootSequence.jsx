import React, { useState, useEffect, useRef } from 'react';

const BootSequence = ({ onComplete }) => {
  const [logs, setLogs] = useState([]);
  const [stage, setStage] = useState('bios'); // 'bios' | 'bootloader' | 'login'
  const [memoryCheck, setMemoryCheck] = useState(0);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const logEndRef = useRef(null);

  // BIOS Stage
  useEffect(() => {
    if (stage === 'bios') {
      const interval = setInterval(() => {
        setMemoryCheck(prev => {
          if (prev >= 65536) { // 64GB
            clearInterval(interval);
            setTimeout(() => setStage('bootloader'), 800);
            return 65536;
          }
          return prev + Math.floor(Math.random() * 2000) + 500;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [stage]);

  // Bootloader Stage
  useEffect(() => {
    if (stage === 'bootloader') {
      const bootText = [
        { text: "Loading Linux 6.8.11-amd64 ...", status: "OK", color: "text-white" },
        { text: "Loading initial ramdisk ...", status: "OK", color: "text-white" },
        { text: "Detected CPU: Neural Core i9-14900K @ 6.2GHz", status: "INFO", color: "text-blue-400" },
        { text: "Memory: 64GB DDR5 8000MHz", status: "INFO", color: "text-blue-400" },
        { text: "Mounting root file system ...", status: "OK", color: "text-green-500" },
        { text: "Activate Swap Space", status: "OK", color: "text-green-500" },
        { text: "Reached target Local File Systems", status: "OK", color: "text-green-500" },
        { text: "Starting Remount Root and Kernel File Systems...", status: "OK", color: "text-white" },
        { text: "Starting Load Kernel Modules...", status: "WARN", color: "text-yellow-500" },
        { text: "Detected GPU: NVIDIA RTX 5090 Ti (24GB)", status: "INFO", color: "text-blue-400" },
        { text: "Initializing Graphics Driver...", status: "OK", color: "text-green-500" },
        { text: "Started Network Time Synchronization.", status: "OK", color: "text-green-500" },
        { text: "Reached target System Initialization.", status: "OK", color: "text-green-500" },
        { text: "Starting Daily man-db regeneration...", status: "OK", color: "text-white" },
        { text: "Started ACPI Event Daemon.", status: "OK", color: "text-green-500" },
        { text: "Starting GNOME Display Manager...", status: "OK", color: "text-green-500" },
        { text: "Started Serial Getty on ttyS0.", status: "OK", color: "text-green-500" },
        { text: "Reaching target Login Prompts...", status: "OK", color: "text-green-500" },
        { text: "User sessions permitted.", status: "OK", color: "text-green-500" },
        { text: "System Ready.", status: "OK", color: "text-cyan-400" },
      ];

      let delay = 0;
      bootText.forEach((item, index) => {
        delay += Math.random() * 100 + 50;
        setTimeout(() => {
          setLogs(prev => [...prev, item]);
          if (logEndRef.current) logEndRef.current.scrollIntoView({ behavior: 'auto' });
          if (index === bootText.length - 1) {
            setTimeout(() => setStage('login'), 1000);
          }
        }, delay);
      });
    }
  }, [stage]);

  // Login Stage
  useEffect(() => {
    if (stage === 'login') {
      const typeUser = async () => {
        const user = "root";
        for (let i = 0; i <= user.length; i++) {
          setUsername(user.slice(0, i));
          await new Promise(r => setTimeout(r, 100 + Math.random() * 100));
        }
        await new Promise(r => setTimeout(r, 600)); // Wait before password
        typePass();
      };

      const typePass = async () => {
        const pass = "toor";
        for (let i = 0; i <= pass.length; i++) {
          setPassword("*".repeat(i));
          await new Promise(r => setTimeout(r, 100 + Math.random() * 100));
        }
        await new Promise(r => setTimeout(r, 800)); // Wait after password
        onComplete();
      };

      setTimeout(typeUser, 500);
    }
  }, [stage, onComplete]);


  if (stage === 'bios') {
    return (
      <div className="h-screen w-screen bg-black text-gray-300 font-mono flex flex-col items-center justify-center p-8 select-none cursor-none relative">
        <div className="w-full max-w-3xl space-y-4">
            <div className="flex justify-between border-b border-gray-700 pb-2 mb-8">
                <span className="text-xl font-bold bg-gray-800 px-2 py-1 text-white">Kali Linux UEFI Firmware v2.4</span>
                <span className="text-xs self-end text-gray-500">Energy Star Certified</span>
            </div>

            <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                    <span>Main Processer : Neural Core i9-14900K @ 6.20GHz</span>
                    <span className="text-green-500">[ OK ]</span>
                </div>
                <div className="flex justify-between">
                    <span>L1/L2/L3 Cache : 64KB/2MB/36MB</span>
                    <span className="text-green-500">[ OK ]</span>
                </div>
                <div className="flex justify-between">
                    <span>System Memory Check : {memoryCheck} MB OK</span>
                    <span className="text-green-500">{memoryCheck >= 65536 ? "[ OK ]" : "Checking..."}</span>
                </div>
                <div className="flex justify-between">
                  <span>Primary Master : NVMe SSD 4TB</span>
                  <span className="text-green-500">[ OK ]</span>
                </div>
                <div className="flex justify-between">
                  <span>Primary Slave : None</span>
                  <span className="text-gray-600">[ -- ]</span>
                </div>
            </div>

            <div className="mt-12 w-full bg-gray-900 h-2 border border-blue-900/50 relative overflow-hidden">
                <div 
                    className="h-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.8)] transition-all duration-75"
                    style={{ width: `${(memoryCheck / 65536) * 100}%` }}
                ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Checking NVRAM..</span>
                <span>Initializing USB Controllers..</span>
            </div>
        </div>

        <div className="absolute bottom-10 left-10 text-xs text-gray-600 font-mono">
           Press DEL to enter Setup, F11 to enter Boot Menu
        </div>
      </div>
    );
  }

  if (stage === 'bootloader') {
    return (
      <div className="h-screen w-screen bg-black text-gray-300 font-mono text-sm p-4 overflow-hidden select-none cursor-none flex flex-col justify-end pb-10">
        <div className="w-full max-w-4xl mx-auto h-full flex flex-col justify-end space-y-0.5">
            {logs.map((log, i) => (
                <div key={i} className="flex gap-3">
                    <span className={`font-bold ${log.status === 'OK' ? 'text-green-500' : log.status === 'WARN' ? 'text-yellow-500' : 'text-blue-400'}`}>
                        [{log.status.padStart(4, ' ')}]
                    </span> 
                    <span className={`${log.color} opacity-90`}>{log.text}</span>
                </div>
            ))}
            <div ref={logEndRef} className="animate-blink h-4 w-2 bg-gray-400 inline-block translate-y-1"></div>
        </div>
      </div>
    );
  }

  return ( // Login Stage
    <div className="h-screen w-screen bg-black text-white font-mono flex items-center justify-center select-none cursor-none">
        <div className="w-full max-w-lg p-8 border border-gray-800 bg-gray-900/50 backdrop-blur-sm rounded shadow-2xl relative overflow-hidden">
            {/* Scanline */}
            <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

            <div className="flex flex-col items-center gap-6 z-10 relative">
                 <img 
                    src="https://www.kali.org/images/kali-dragon-icon.svg" 
                    className="w-24 h-24 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-pulse"
                    alt="Kali Logo"
                 />
                 
                 <div className="w-full space-y-4">
                     <div className="text-center">
                         <h1 className="text-xl font-bold tracking-wider text-gray-200">Kali Linux</h1>
                         <p className="text-xs text-blue-400 opacity-70">AUTHORIZED ACCESS ONLY</p>
                     </div>

                     <div className="space-y-2 mt-6 text-sm">
                         <div className="flex gap-2">
                             <span className="text-green-400">kali-linux login:</span>
                             <span className="text-white">{username}</span>
                             {username.length < 4 && <span className="animate-blink w-2 h-4 bg-gray-400 inline-block align-middle"></span>}
                         </div>
                         {username.length >= 4 && (
                            <div className="flex gap-2">
                                <span className="text-green-400">Password:</span>
                                <span className="text-white">{password}</span>
                                {password.length < 4 && <span className="animate-blink w-2 h-4 bg-gray-400 inline-block align-middle"></span>}
                            </div>
                         )}
                     </div>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default BootSequence;
