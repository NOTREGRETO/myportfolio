import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, Terminal as TerminalIcon, ShieldCheck, Zap } from 'lucide-react';

const KALI_AI_AGENT = {
  name: 'KALI_SYSTEM_AI',
  version: 'v2.4.0',
  persona: 'A helpful, highly technical security-focused AI assistant for the Kali Linux Portfolio environment.',
  initialGREETING: "System initialization complete. KALI AI Agent online. How can I assist with your security audit or portfolio navigation today?",
};

const WorldChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Initial Greeting
    const timer = setTimeout(() => {
      setMessages([{
        id: 'init',
        user: KALI_AI_AGENT.name,
        text: KALI_AI_AGENT.initialGREETING,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        role: 'assistant'
      }]);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const generateAIResponse = async (userInput) => {
    setIsTyping(true);
    
    // Safety check for Puter.js availability
    if (!window.puter) {
      const thinkTime = 1500;
      await new Promise(resolve => setTimeout(resolve, thinkTime));
      setMessages(prev => [...prev, {
        id: Date.now(),
        user: KALI_AI_AGENT.name,
        text: "System Error: Puter.js Neural Bridge not initialized. Please refresh the environment.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        role: 'assistant'
      }]);
      setIsTyping(false);
      return;
    }

    try {
      // Construct the system context
      const systemPrompt = `Context: You are KALI AI (v2.4.0), a technical security-focused assistant for Parth Arora's portfolio. Persona: Technical, professional, hacker-toned, concise. 
      User Query: ${userInput}`;

      // Use Puter.js free dynamic AI engine with advanced reasoning
      const response = await window.puter.ai.chat(systemPrompt, {
        model: 'qwen/qwen3-max-thinking'
      });

      // Puter.js response handling - deep parsing to avoid [object Object]
      let rawText = "";
      
      const extractText = (obj) => {
        if (!obj) return "";
        if (typeof obj === 'string') return obj;
        
        // Try common field mappings
        const text = obj.content || obj.message?.content || obj.text || obj.message || 
                     obj.choices?.[0]?.message?.content || obj.choices?.[0]?.text;
        
        if (typeof text === 'string') return text;
        if (typeof text === 'object' && text !== null) return extractText(text);
        
        return JSON.stringify(obj);
      };

      try {
        if (typeof response === 'string') {
          const trimmed = response.trim();
          if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
            try {
              const parsed = JSON.parse(trimmed);
              rawText = extractText(parsed);
            } catch (e) {
              rawText = response;
            }
          } else {
            rawText = response;
          }
        } else {
          rawText = extractText(response);
        }
      } catch (err) {
        rawText = String(response);
      }

      setMessages(prev => [...prev, {
        id: Date.now(),
        user: KALI_AI_AGENT.name,
        text: (rawText || "Neural link stable, but no data received.").trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        role: 'assistant'
      }]);
    } catch (error) {
      console.error("Puter AI Error:", error);
      
      let errorDisplay = error?.message || JSON.stringify(error);
      
      if (errorDisplay.includes('403') || errorDisplay.includes('forbidden')) {
        setMessages(prev => [...prev, {
          id: Date.now(),
          user: KALI_AI_AGENT.name,
          text: "Neural Link Forbidden. Puter.js often requires a one-time connection on localhost. Click the button below to authorize.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          role: 'assistant',
          isAuthError: true
        }]);
      } else {
        setMessages(prev => [...prev, {
          id: Date.now(),
          user: KALI_AI_AGENT.name,
          text: "Neural link lost. Trace: " + errorDisplay,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          role: 'assistant'
        }]);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const handlePuterAuth = async () => {
    try {
       await window.puter.auth.signIn();
       alert("Neural Link Authenticated! You can now use the AI.");
    } catch (err) {
       console.error("Auth failed", err);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = {
      id: Date.now(),
      user: 'USER_SEC_CORE',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      role: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    
    generateAIResponse(currentInput);
  };

  return (
    <div className="h-full flex flex-col bg-[#0d1117] text-white font-mono selection:bg-kali-accent/30">
      {/* AI Header */}
      <div className="p-4 border-b border-white/5 bg-[#161b22]/80 backdrop-blur-md flex items-center justify-between z-10 box-decoration-clone">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-10 h-10 bg-kali-accent/20 rounded-xl flex items-center justify-center border border-kali-accent/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                <Bot className="w-6 h-6 text-kali-accent animate-pulse" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#161b22] shadow-[0_0_8px_#22c55e]"></span>
          </div>
          <div>
            <div className="flex items-center gap-2">
                <h3 className="text-sm font-black tracking-tighter text-white">KALI_SYSTEM_CORE</h3>
                <span className="text-[8px] bg-kali-accent/10 text-kali-accent px-1.5 py-0.5 rounded border border-kali-accent/20 font-bold">AI ACTIVE</span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Neural Interface {KALI_AI_AGENT.version}</span>
                <span className="w-1 h-3 bg-white/5"></span>
                <div className="flex gap-0.5">
                    {[1,2,3,4].map(i => <div key={i} className="w-1 h-1 bg-kali-accent/40 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}></div>)}
                </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
            <div className="p-2 hover:bg-white/5 rounded-lg transition-colors cursor-help group relative">
                <ShieldCheck className="w-4 h-4 text-gray-500 group-hover:text-green-400" />
                <div className="absolute top-full right-0 mt-2 w-48 p-2 bg-black border border-white/10 rounded-lg text-[10px] hidden group-hover:block z-50 shadow-2xl">
                    <p className="text-green-400 font-bold mb-1">SECURITY STATUS: ENCRYPTED</p>
                    <p className="text-gray-400">All neural communications are end-to-end encrypted via KALI-SEC protocol.</p>
                </div>
            </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide scroll-smooth">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} group animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`flex items-start gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-500 ${
                    msg.role === 'user' 
                        ? 'bg-white/5 border-white/10 group-hover:border-white/20' 
                        : 'bg-kali-accent/10 border-kali-accent/20 group-hover:border-kali-accent/40'
                }`}>
                    {msg.role === 'user' ? <User className="w-4 h-4 text-gray-400" /> : <Sparkles className="w-4 h-4 text-kali-accent" />}
                </div>
                
                <div className="flex flex-col gap-1.5">
                    <div className={`flex items-center gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <span className={`text-[10px] font-black tracking-widest uppercase ${msg.role === 'user' ? 'text-gray-400' : 'text-kali-accent'}`}>
                            {msg.user}
                        </span>
                        <span className="text-[9px] text-gray-600 font-bold">{msg.time}</span>
                    </div>
                    
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed transition-all duration-300 ${
                        msg.role === 'user' 
                            ? 'bg-transparent text-gray-200 text-right px-0' 
                            : 'bg-[#161b22] border border-kali-accent/10 rounded-tl-none text-gray-300 shadow-[0_4px_20px_rgba(0,0,0,0.2)] group-hover:border-kali-accent/30'
                    }`}>
                        {msg.role === 'assistant' ? (
                            <TypingEffect text={msg.text} />
                        ) : (
                            msg.text
                        )}
                        {msg.isAuthError && (
                          <button 
                            onClick={handlePuterAuth}
                            className="mt-3 w-full py-2 bg-kali-accent text-white rounded-lg font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                          >
                            <Zap className="w-4 h-4" />
                            Connect to Neural Link
                          </button>
                        )}
                    </div>
                </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start animate-in fade-in duration-300">
            <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-kali-accent/10 border border-kali-accent/20 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-kali-accent animate-pulse" />
                </div>
                <div className="bg-[#161b22] border border-kali-accent/10 p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-kali-accent rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-kali-accent rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-kali-accent rounded-full animate-bounce"></div>
                </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* AI Interaction Controls */}
      <div className="p-4 bg-[#161b22]/50 border-t border-white/5">
        <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-hide">
            {['About Projects', 'Technical Skills', 'How to help?', 'Contact Info'].map((hint) => (
                <button 
                  key={hint}
                  onClick={() => { setInput(hint); }}
                  className="whitespace-nowrap px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-[10px] font-bold text-gray-400 hover:text-white transition-all transform active:scale-95"
                >
                    {hint}
                </button>
            ))}
        </div>
        
        <form onSubmit={handleSendMessage} className="relative flex items-center gap-3">
            <div className="absolute left-4 pointer-events-none">
                <Zap className={`w-4 h-4 transition-colors ${input.trim() ? 'text-kali-accent' : 'text-gray-600'}`} />
            </div>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isTyping ? "KALI is processing..." : "Initialize command or ask a question..."} 
              disabled={isTyping}
              className="flex-1 bg-[#0d1117] border border-white/10 rounded-xl pl-11 pr-14 py-4 outline-none focus:border-kali-accent/50 focus:ring-1 focus:ring-kali-accent/20 transition-all text-sm placeholder:text-gray-600 disabled:opacity-50"
            />
            <button 
              disabled={!input.trim() || isTyping}
              className={`absolute right-2 w-10 h-10 rounded-lg flex items-center justify-center transition-all transform active:scale-90 shadow-xl ${
                input.trim() && !isTyping 
                    ? 'bg-kali-accent text-white hover:bg-blue-600 shadow-blue-500/20' 
                    : 'bg-white/5 text-gray-600 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
        </form>
        <div className="mt-3 flex items-center justify-between text-[8px] font-bold text-gray-600 tracking-[0.2em] uppercase px-1">
            <span>System Status: Optimal</span>
            <span>Neural Link: 128-bit Encrypted</span>
        </div>
      </div>
    </div>
  );
};

// Add Typing Effect Component
const TypingEffect = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
        setDisplayedText(text.slice(0, index + 1));
        index++;
        if (index === text.length) clearInterval(interval);
    }, 10); // Adjust typing speed here
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayedText}</span>;
};

export default WorldChat;

