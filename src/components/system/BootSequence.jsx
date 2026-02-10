import React, { useState, useEffect } from 'react';

const BootSequence = ({ onComplete }) => {
  const [logs, setLogs] = useState([]);
  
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
    "[  OK  ] Started Command Scheduler.",
    "[  OK  ] Started Getty on tty1.",
    "[  OK  ] Reached target Login Prompts.",
    "kali-linux login: root",
    "Password: ",
    "Welcome to Kali Linux 2024.4 (GNU/Linux 6.8.11-amd64 x86_64)",
    "",
    " * Documentation:  https://www.kali.org/docs/",
    " * Support:        https://forums.kali.org/",
    " * Labs:           https://www.kali.org/get-kali/#kali-platforms",
    "",
    "Last login: " + new Date().toString()
  ];

  useEffect(() => {
    let delay = 0;
    bootText.forEach((line, index) => {
      delay += Math.random() * 300 + 100;
      setTimeout(() => {
        setLogs(prev => [...prev, line]);
        if (index === bootText.length - 1) {
          setTimeout(onComplete, 800);
        }
      }, delay);
    });
  }, []);

  return (
    <div className="h-screen w-screen bg-black text-gray-400 font-mono text-sm p-4 overflow-hidden select-none cursor-wait">
      {logs.map((log, i) => (
        <div key={i} className="whitespace-pre-wrap">
          {log.includes("[  OK  ]") ? (
            <span>
              [ <span className="text-green-500 font-bold"> OK </span> ] {log.replace("[  OK  ] ", "")}
            </span>
          ) : (
            log
          )}
        </div>
      ))}
      <div className="animate-pulse">_</div>
    </div>
  );
};

export default BootSequence;
