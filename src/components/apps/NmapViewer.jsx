import React from 'react';
import { Shield, Terminal, Zap, Search, Activity, Lock, Save, HelpCircle, ChevronRight, FileText } from 'lucide-react';

const NmapViewer = () => {
  const sections = [
    {
      title: "1. Target Specification",
      icon: <Search className="w-5 h-5 text-blue-600" />,
      commands: [
        { cmd: "nmap 192.168.1.1", desc: "Scan a single IP" },
        { cmd: "nmap 192.168.1.1-254", desc: "Scan a range of IPs" },
        { cmd: "nmap 192.168.1.0/24", desc: "Scan using CIDR notation" },
        { cmd: "-iL <file>", desc: "Scan targets from a file" },
        { cmd: "-iR <num>", desc: "Scan random hosts" },
        { cmd: "--exclude <host>", desc: "Exclude listed hosts from scan" }
      ]
    },
    {
      title: "2. Host Discovery",
      icon: <Activity className="w-5 h-5 text-green-600" />,
      commands: [
        { cmd: "-sL", desc: "List Scan - List targets only, no scan" },
        { cmd: "-sn", desc: "Ping Scan - Disable port scanning" },
        { cmd: "-Pn", desc: "No Ping - Treat all hosts as online" },
        { cmd: "-PS/PA/PU", desc: "TCP SYN/ACK or UDP discovery" },
        { cmd: "-PR", desc: "ARP Discovery - Use on local networks" },
        { cmd: "-n", desc: "Never do DNS resolution" }
      ]
    },
    {
      title: "3. Scan Techniques",
      icon: <Zap className="w-5 h-5 text-yellow-600" />,
      commands: [
        { cmd: "-sS", desc: "TCP SYN port scan (Stealthy, half-open)" },
        { cmd: "-sT", desc: "TCP Connect port scan (Default no-root)" },
        { cmd: "-sU", desc: "UDP port scan" },
        { cmd: "-sA", desc: "TCP ACK port scan" },
        { cmd: "-sW", desc: "TCP Window port scan" },
        { cmd: "-sM", desc: "TCP Maimon port scan" }
      ]
    },
    {
      title: "4. Port Specification",
      icon: <Terminal className="w-5 h-5 text-purple-600" />,
      commands: [
        { cmd: "-p <port>", desc: "Scan specific port (e.g., -p 80)" },
        { cmd: "-p 1-1024", desc: "Scan port range" },
        { cmd: "-p-", desc: "Scan all 65535 ports" },
        { cmd: "-F", desc: "Fast mode - Scan top 100 ports" },
        { cmd: "--top-ports <n>", desc: "Scan top <n> common ports" }
      ]
    },
    {
      title: "5. Service & OS Detection",
      icon: <Shield className="w-5 h-5 text-red-600" />,
      commands: [
        { cmd: "-sV", desc: "Determine service/version info" },
        { cmd: "--version-intensity <n>", desc: "Intensity (0-9)" },
        { cmd: "-O", desc: "Enable OS detection" },
        { cmd: "--osscan-guess", desc: "Guess OS more aggressively" },
        { cmd: "-A", desc: "OS detection, Version & Script scanning" }
      ]
    },
    {
      title: "6. Timing & Performance",
      icon: <Activity className="w-5 h-5 text-cyan-600" />,
      commands: [
        { cmd: "-T<0-5>", desc: "Templates: 0(Slow) to 5(Insane)" },
        { cmd: "--host-timeout <ms>", desc: "Give up on target after X ms" },
        { cmd: "--scan-delay <ms>", desc: "Adjust delay between probes" },
        { cmd: "--min-rate <num>", desc: "Send packets no slower than X" },
        { cmd: "--max-retries <n>", desc: "Max probe retransmissions" }
      ]
    },
    {
      title: "7. NSE Scripts",
      icon: <FileText className="w-5 h-5 text-indigo-600" />,
      commands: [
        { cmd: "-sC", desc: "Scan with default NSE scripts" },
        { cmd: "--script=<name>", desc: "Run a single script (e.g., banner)" },
        { cmd: "--script=vuln", desc: "Scan for known vulnerabilities" },
        { cmd: "--script-args=<args>", desc: "Arguments for NSE scripts" }
      ]
    },
    {
      title: "8. Evasion & Spoofing",
      icon: <Lock className="w-5 h-5 text-orange-600" />,
      commands: [
        { cmd: "-f", desc: "Fragment packets (bypass filters)" },
        { cmd: "-D <d1,d2>", desc: "Cloak a scan with decoys" },
        { cmd: "-S <IP>", desc: "Spoof source address" },
        { cmd: "-g <port>", desc: "Use specific source port" },
        { cmd: "--data-length <n>", desc: "Append random data to packets" }
      ]
    },
    {
      title: "9. Output Formats",
      icon: <Save className="w-5 h-5 text-emerald-600" />,
      commands: [
        { cmd: "-oN <file>", desc: "Normal output to a file" },
        { cmd: "-oX <file>", desc: "XML output to a file" },
        { cmd: "-oG <file>", desc: "Grepable output to a file" },
        { cmd: "-oA <base>", desc: "All 3 major formats at once" },
        { cmd: "-v / -vv", desc: "Increase verbosity level" }
      ]
    },
    {
      title: "10. Other Operations",
      icon: <HelpCircle className="w-5 h-5 text-gray-600" />,
      commands: [
        { cmd: "-6", desc: "Enable IPv6 scanning" },
        { cmd: "--open", desc: "Only show open ports" },
        { cmd: "--resume <file>", desc: "Resume an aborted scan" },
        { cmd: "--iflist", desc: "List interfaces and routes" }
      ]
    }
  ];

  return (
    <div className="h-full bg-[#33363d] overflow-y-auto p-4 md:p-8 flex justify-center">
      <div className="bg-white w-full max-w-[850px] shadow-2xl h-fit min-h-[1100px] p-8 md:p-12 text-gray-800 font-sans selection:bg-blue-100 relative mb-8">
        
        {/* PDF Watermark */}
        <div className="absolute top-10 right-12 border-2 border-red-500/20 text-red-500/20 font-bold px-3 py-1 rotate-12 text-xl pointer-events-none uppercase">
          Technical Reference
        </div>

        {/* Header */}
        <header className="border-b-4 border-gray-900 pb-6 mb-10 flex justify-between items-end">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Terminal className="w-10 h-10 text-gray-900" />
              <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Nmap</h1>
            </div>
            <h2 className="text-xl font-bold text-blue-700 uppercase tracking-widest">Network Mapper Utility Cheat Sheet</h2>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-500 uppercase">Version 1.0 / 2026</p>
            <p className="text-[10px] text-gray-400 font-mono tracking-tighter">SEC_REF_ID: 0x7F2_NMAP</p>
          </div>
        </header>

        {/* Intro Body */}
        <div className="mb-10 text-sm text-gray-600 leading-relaxed max-w-[90%] italic border-l-2 border-gray-200 pl-4">
          Nmap ("Network Mapper") is a free and open source utility for network discovery and security auditing. 
          This document serves as a high-level reference for Cyber Security Engineers and Blue Team professionals.
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {sections.map((section, idx) => (
            <section key={idx} className="flex flex-col">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-1.5 bg-gray-100 rounded-lg">
                  {section.icon}
                </div>
                <h3 className="text-base font-black text-gray-900 uppercase tracking-tight border-b-2 border-gray-100 pb-1 flex-1">
                  {section.title}
                </h3>
              </div>
              
              <div className="space-y-5">
                {section.commands.map((item, cIdx) => (
                  <div key={cIdx} className="group">
                    <div className="flex items-center gap-2 mb-1">
                      <ChevronRight className="w-3 h-3 text-blue-500 shrink-0" />
                      <code className="bg-gray-900 text-blue-300 px-2 py-0.5 rounded text-[11px] font-mono font-bold tracking-tight whitespace-nowrap">
                        {item.cmd}
                      </code>
                    </div>
                    <p className="text-[12px] text-gray-700 pl-5 leading-tight font-semibold">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Expert Tip Box */}
        <div className="mt-16 p-6 bg-blue-50 border-2 border-blue-200 rounded-xl relative overflow-hidden">
          <Zap className="absolute -right-4 -bottom-4 w-24 h-24 text-blue-100/50" />
          <h4 className="text-sm font-bold text-blue-900 uppercase mb-3 flex items-center gap-2">
            <Save className="w-4 h-4" /> Professional Best Practice
          </h4>
          <p className="text-[13px] text-blue-800 leading-relaxed relative z-10 font-medium">
            Always use <code className="bg-blue-200/50 px-1 rounded font-bold">-oA &lt;basename&gt;</code> to save your output in all three major formats 
            (Normal, XML, and Grepable). This ensures compatibility with reporting tools like Metasploit, 
            Zenmap, and custom parsing scripts. For stealth, combine <code className="bg-blue-200/50 px-1 rounded font-bold">-T2</code> and <code className="bg-blue-200/50 px-1 rounded font-bold">-n</code> to minimize 
            bandwidth and avoid leaving DNS logs.
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-6 border-t border-gray-200 flex justify-between items-center text-gray-400">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
            <Shield className="w-3 h-3 text-blue-500" /> Defensive Security Reference
          </div>
          <div className="text-[10px] italic hidden sm:block">
            Part of the Parth Arora Cyber Security Portfolio
          </div>
          <div className="text-[10px] font-black tracking-widest">
            PAGE 01 / 01
          </div>
        </footer>

      </div>
    </div>
  );
};

export default NmapViewer;
