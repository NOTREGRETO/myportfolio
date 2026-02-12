import React, { useState, useEffect, useRef } from 'react';

const BootSequence = ({ onComplete }) => {
  const [logs, setLogs] = useState([]);
  const [stage, setStage] = useState('bios'); // 'bios' | 'bootloader' | 'kernel'
  const [progress, setProgress] = useState(0);
  const logEndRef = useRef(null);
  
  // BIOS Stage: Logo & Progress Bar
  useEffect(() => {
    if (stage === 'bios') {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setStage('bootloader'), 500);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 150);
        return () => clearInterval(timer);
    }
  }, [stage]);

  // Bootloader Stage: Scrolling Text
  useEffect(() => {
      if (stage === 'bootloader') {
        const bootText = [
            "[  OK  ] Started GNOME Display Manager.",
            "[  OK  ] Started Regular background program processing daemon.",
            "[  OK  ] Started System Logging Service.",
            "[  OK  ] Reached target System Initialization.",
            "[  OK  ] Listening on D-Bus System Message Bus Socket.",
            "[  OK  ] Reached target Sockets.",
            "[  OK  ] Reached target Basic System.",
            "         Starting Network Manager...",
            "[  OK  ] Started Network Manager.",
            "[  OK  ] Reached target Network.",
            "         Starting Permit User Sessions...",
            "[  OK  ] Started Permit User Sessions.",
            "         Loading God Mode Kernel modules...",
            "[  OK  ] Injected Neural Interface.",
            "[  OK  ] Started Command Scheduler.",
            "[  OK  ] Started Getty on tty1.",
            "[  OK  ] Reached target Login Prompts.",
            "",
            "kali-linux login: root",
            "Password: ",
            "Welcome to Kali Linux 2024.4 (GNU/Linux 6.8.11-amd64 x86_64)",
            "",
            " * Documentation:  https://www.kali.org/docs/",
            " * Support:        https://forums.kali.org/",
            " * Labs:           https://www.kali.org/get-kali/#kali-platforms",
            "",
            "Last login: " + new Date().toString() + " on tty1",
            "System Status: GOD MODE AVAILABLE"
        ];

        let delay = 0;
        bootText.forEach((line, index) => {
            delay += Math.random() * 80 + 20; // Faster scroll
            setTimeout(() => {
                setLogs(prev => [...prev, line]);
                // Scroll to bottom
                if (logEndRef.current) {
                    logEndRef.current.scrollIntoView({ behavior: 'smooth' });
                }
                
                if (index === bootText.length - 1) {
                    setTimeout(onComplete, 800);
                }
            }, delay);
        });
      }
  }, [stage, onComplete]);

  if (stage === 'bios') {
      return (
          <div className="h-screen w-screen bg-black flex flex-col items-center justify-center p-10 cursor-none">
              <div className="relative mb-12">
                  <img 
                      src="https://www.kali.org/images/kali-dragon-icon.svg" 
                      alt="Kali Dragon" 
                      className="w-48 h-48 opacity-90 drop-shadow-[0_0_35px_rgba(59,130,246,0.6)] animate-pulse"
                  />
                  {/* Subtle ring animation */}
                  <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full animate-ping opacity-20"></div>
              </div>
              
              <div className="w-96 space-y-2">
                  <div className="flex justify-between text-xs font-mono text-blue-400/80 uppercase tracking-widest">
                       <span>Trusted Platform Module</span>
                       <span>Secure Boot: Disabled</span>
                  </div>
                  
                  {/* Progress Bar Container */}
                  <div className="h-1 w-full bg-gray-900 rounded-full overflow-hidden border border-gray-800">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-900 via-blue-500 to-cyan-400 transition-all duration-200 ease-out"
                        style={{ width: `${progress}%` }}
                      ></div>
                  </div>

                  <div className="flex justify-between text-[10px] font-mono text-gray-600">
                       <span>BIOS v4.19</span>
                       <span>MemCheck: OK</span>
                  </div>
              </div>

              <div className="absolute bottom-10 text-center font-mono text-xs text-gray-700">
                  <p>Kali Linux "God Mode" Edition</p>
                  <p className="mt-1">Initializing Neural Core...</p>
              </div>
          </div>
      );
  }

  return (
    <div className="h-screen w-screen bg-black text-gray-400 font-mono text-sm p-4 overflow-hidden select-none cursor-wait flex flex-col justify-end pb-10">
      <div className="w-full max-w-4xl mx-auto space-y-1">
        {logs.map((log, i) => (
            <div key={i} className="whitespace-pre-wrap break-words">
            {log.includes("[  OK  ]") ? (
                <span>
                [ <span className="text-green-500 font-bold"> OK </span> ] {log.replace("[  OK  ] ", "")}
                </span>
            ) : log.includes("Password:") ? (
                <span>{log} <span className="animate-pulse">****</span></span>
            ) : (
                log
            )}
            </div>
        ))}
        <div ref={logEndRef} className="animate-pulse text-green-500 font-bold">_</div>
      </div>
    </div>
  );
};

export default BootSequence;
