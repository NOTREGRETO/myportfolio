import React, { useState, useEffect, useRef } from 'react';
import { useWindowManager } from '../windows/WindowManager';

const Terminal = ({ initialCommand = null }) => {
  const { openWindow, closeWindow, activeWindowId, setMatrixMode, setStealthMode } = useWindowManager();
  const [history, setHistory] = useState([
    { type: 'output', content: "root@kali:~#", color: "#ff0000" },
    { type: 'output', content: "    _  __     _ _ \n   | |/ /__ _| (_)\n   | ' // _` | | |\n   | . \\ (_| | | |\n   |_|\\_\\__,_|_|_|\n    ", color: "#ff0000" },
    { type: 'output', content: "Welcome to Kali Linux Terminal! Type `help` to get started.", color: "#ff0000" },
    { type: 'output', content: "" },
  ]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState("root");
  const [hostname, setHostname] = useState("kali");
  const [currentDir, setCurrentDir] = useState("~");
  
  // Simulated File System
  const [files, setFiles] = useState({
    "~": ["Desktop", "Documents", "Downloads", "Music", "Pictures", "Public", "Templates", "Videos"],
    "~/Desktop": ["Projects", "My CV", "README.txt"],
    "~/Desktop/Projects": ["PixelMoviies", "WinoraaGlobal"],
    "~/Desktop/My CV": ["Parth_Arora_CV.pdf"],
    "~/Documents": ["targets.csv"],
    "~/Downloads": ["payload.sh"],
  });

  // Simulated File Contents
  const fileContent = {
    "README.txt": "Welcome to Kali Linux Portfolio! This is a simulated environment created by Parth Arora.",
    "targets.csv": "IP,Hostname,Status\n192.168.1.1,Router,Up\n192.168.1.10,Workstation,Up\n192.168.1.15,Server,Down",
    "payload.sh": "#!/bin/bash\necho \"Payload executed successfully...\"\nrm -rf / # Just kidding!",
    "Parth_Arora_CV.pdf": "[PDF Binary Data] - Use the File Explorer to view this document properly."
  };

  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (initialCommand) {
        handleCommand(initialCommand);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [history]);

  const handleCommand = (cmdText) => {
    const originalCmd = cmdText.trim();
    if (!originalCmd) return;

    if (originalCmd === 'clear') {
        setHistory([]);
        setInput("");
        return;
    }

    const newHistory = [...history];
    newHistory.push({ type: 'command', content: originalCmd });

    const parts = originalCmd.split(/\s+/);
    const command = parts[0];
    const args = parts.slice(1);
    const argsStr = args.join(" ");

    switch (command) {
      case 'help':
        newHistory.push({ type: 'output', content: "Available Commands:\n- ls: List files and directories\n- cd <dir>: Change directory\n- cat <file>: View file content\n- pwd: Print working directory\n- whoami: Show current user\n- clear: Clear terminal\n- neofetch: System info\n- exit: Logout session" });
        break;

      case 'ls':
        const dirToShow = args[0] ? (args[0].startsWith("/") ? args[0].replace("/home/kali", "~") : (currentDir === "~" ? `~/${args[0]}` : `${currentDir}/${args[0]}`)) : currentDir;
        if (files[dirToShow]) {
          newHistory.push({ type: 'output', content: files[dirToShow].join("  ") });
        } else {
          newHistory.push({ type: 'output', content: files[currentDir].join("  ") });
        }
        break;

      case 'cd':
        if (!args[0] || args[0] === '~') {
          setCurrentDir("~");
        } else if (args[0] === '..') {
          if (currentDir !== "~") {
            const pathParts = currentDir.split("/");
            pathParts.pop();
            setCurrentDir(pathParts.length === 1 ? "~" : pathParts.join("/"));
          }
        } else {
          const target = args[0].startsWith("/") ? args[0].replace("/home/kali", "~") : (currentDir === "~" ? `~/${args[0]}` : `${currentDir}/${args[0]}`);
          if (files[target]) {
            setCurrentDir(target);
          } else {
            newHistory.push({ type: 'output', content: `cd: no such file or directory: ${args[0]}` });
          }
        }
        break;

      case 'cat':
        if (!args[0]) {
          newHistory.push({ type: 'output', content: "cat: missing file operand" });
        } else if (fileContent[args[0]]) {
          newHistory.push({ type: 'output', content: fileContent[args[0]] });
        } else {
          newHistory.push({ type: 'output', content: `cat: ${args[0]}: No such file or directory` });
        }
        break;

      case 'pwd':
        newHistory.push({ type: 'output', content: currentDir === "~" ? "/home/kali" : currentDir.replace("~", "/home/kali") });
        break;

      case 'whoami':
        newHistory.push({ type: 'output', content: user });
        break;

      case 'neofetch':
        newHistory.push({ type: 'output', content: "OS: Kali GNU/Linux\nKernel: 6.8.11-amd64\nShell: zsh\nResolution: 1920x1080\nUptime: 2 hours, 14 mins" });
        break;

      case 'whois':
        if (!argsStr) {
            newHistory.push({ type: 'output', content: "whois: missing domain operand" });
        } else {
            newHistory.push({ type: 'output', content: `Checking database for ${argsStr}...\nRegistrar: MarkMonitor Inc.\nStatus: active\nName Servers: ns1.stack.com` });
        }
        break;

      case 'nmap':
        newHistory.push({ type: 'output', content: `Starting Nmap scan on ${argsStr || 'network'}...\nHost is up (0.001s latency).\nPORT   STATE SERVICE\n80/tcp open  http\n443/tcp open  https` });
        break;

      case 'stealth':
        setStealthMode(prev => !prev);
        newHistory.push({ type: 'output', content: "Toggling Gray Man Persona... (Press command again to return)" });
        break;

      case 'assistant':
        if (!argsStr) {
            newHistory.push({ type: 'output', content: "Core AI: How can I assist you, Operator? (Usage: assistant <query>)" });
        } else {
             newHistory.push({ type: 'output', content: `Processing query: "${argsStr}"...` });
             setTimeout(() => {
                 const responses = [
                     "Analyzing target architecture... Vulnerability found in glibc. Recommend exploit CVE-2023-4911.",
                     "Optimizing network route for maximum stealth. Tor circuit established.",
                     "Decrypted payload hash matches known signature: Lazarus Group APT.",
                     "Deploying polymorphic shellcode... Success. Session established."
                 ];
                 const response = responses[Math.floor(Math.random() * responses.length)];
                 setHistory(prev => [...prev, { type: 'output', content: `[AI]: ${response}`, color: '#00ff00' }]);
             }, 1500);
        }
        break;

      case 'exit':
        newHistory.push({ type: 'output', content: "logout" });
        setTimeout(() => closeWindow(activeWindowId), 100);
        break;

      case 'matrix':
      case 'cmatrix':
      case 'hollywood':
        setMatrixMode(prev => !prev);
        newHistory.push({ type: 'output', content: "Taking the Red Pill... (Press command again to exit)" });
        break;

      case 'god':
        newHistory.push({ type: 'output', content: "GOD MODE ACTIVATED.\nUnlimited Power Granted.\nSystem Resources: UNBOUNDED.\nNetwork Access: OMNIPOTENT." });
        break;

      case 'hack':
        if (!argsStr) {
            newHistory.push({ type: 'output', content: "Usage: hack <target>" });
        } else {
            const target = argsStr;
            newHistory.push({ type: 'output', content: `Initiating attack on ${target}...` });
            setTimeout(() => {
                setHistory(prev => [...prev, { type: 'output', content: `[+] Scanning ports on ${target}...` }]);
            }, 500);
            setTimeout(() => {
                setHistory(prev => [...prev, { type: 'output', content: `[+] Found open port: 80 (HTTP)` }]);
                setHistory(prev => [...prev, { type: 'output', content: `[+] Found open port: 443 (HTTPS)` }]);
                setHistory(prev => [...prev, { type: 'output', content: `[+] Found open port: 22 (SSH)` }]);
            }, 1500);
            setTimeout(() => {
                setHistory(prev => [...prev, { type: 'output', content: `[*] Brute-forcing SSH credentials...` }]);
            }, 2500);
            setTimeout(() => {
                setHistory(prev => [...prev, { type: 'output', content: `[!] Success! Credentials found: root:toor` }]);
                setHistory(prev => [...prev, { type: 'output', content: `[+] Accessing ${target}...` }]);
            }, 4500);
        }
        break;

      default:
        if (command) {
          newHistory.push({ type: 'output', content: `zsh: command not found: ${command}` });
        }
        break;
    }
    
    setHistory(newHistory);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
        handleCommand(input);
        setInput("");
    }
  };

  return (
    <div 
        className="h-full bg-black text-[#ff0000] p-4 font-mono text-sm overflow-y-auto selection:bg-red-900/30 border-2 border-[#ff0000]/50 rounded-none relative"
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        data-lenis-prevent
    >
      {/* Simulation Command History */}
      {history.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap break-words leading-tight mb-1 font-mono tracking-tight">
            {line.type === 'command' ? (
                <div>
                    <span className="text-[#4c87ff] font-bold">{user}@{hostname}:{currentDir}# </span>
                    <span className="text-white">{line.content}</span>
                </div>
            ) : (
                <div style={{ color: line.color || "#00f2ff", opacity: 0.9 }}>{line.content}</div>
            )}
        </div>
      ))}

      {/* Current Prompt */}
      <div className="flex items-center">
          <span className="text-[#4c87ff] font-bold">{user}@{hostname}:{currentDir}# </span>
          <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none border-none text-white p-0 ml-1"
              autoFocus
              autoComplete="off"
          />
      </div>
    </div>
  );
};

export default Terminal;
