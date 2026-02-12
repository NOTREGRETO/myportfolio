import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, Linkedin, MessageSquare, ExternalLink, Check, Copy } from 'lucide-react';

const SocialsWidget = () => {
    const [copied, setCopied] = useState(false);

    const socials = [
        {
            name: 'Instagram',
            icon: <Instagram size={18} />,
            url: 'https://www.instagram.com/_.parth.3nx?igsh=aXNhNXIwdjkyMTFl',
            color: 'hover:text-pink-500 hover:bg-pink-500/10 hover:border-pink-500/20'
        },
        {
            name: 'LinkedIn',
            icon: <Linkedin size={18} />,
            url: 'https://www.linkedin.com/in/parth-arora-1343b5368?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
            color: 'hover:text-blue-500 hover:bg-blue-500/10 hover:border-blue-500/20'
        },
        {
            name: 'Gmail',
            icon: <Mail size={18} />,
            url: 'https://mail.google.com/mail/?view=cm&fs=1&to=parthxcore@gmail.com',
            color: 'hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20',
            primary: true
        }
    ];

    const discordId = "1051005126359396384";

    const handleCopyDiscord = () => {
        navigator.clipboard.writeText(discordId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full flex justify-center items-center px-6 py-2">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-full max-w-4xl relative group"
            >
                <div className="relative bg-black/20 backdrop-blur-md border border-white/5 p-5 rounded-2xl overflow-hidden transition-colors hover:bg-black/30">
                    
                    {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Connect
                        </h3>
                        <span className="text-[10px] text-gray-500 font-mono">SOCIAL UPLINK</span>
                    </div>

                    {/* Social Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        {socials.map((social, index) => (
                            <a 
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                className={`flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/5 transition-all duration-300 group/item cursor-pointer ${social.color} ${social.primary ? 'col-span-2 justify-center bg-white/10 border-white/10' : ''}`}
                            >
                                <div className="transition-transform duration-300 group-hover/item:scale-110 group-hover/item:rotate-3">
                                    {social.icon}
                                </div>
                                <span className={`text-xs font-bold tracking-wide text-gray-300 group-hover/item:text-white transition-colors`}>
                                    {social.primary ? 'Send Message (Gmail)' : social.name}
                                </span>
                                {!social.primary && <ExternalLink size={10} className="ml-auto opacity-0 group-hover/item:opacity-50 transition-opacity" />}
                            </a>
                        ))}
                    </div>

                    {/* Discord Section (Direct Link) */}
                    <a 
                        href={`https://discord.com/users/${discordId}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl border border-[#5865F2]/20 bg-[#5865F2]/5 hover:bg-[#5865F2]/10 hover:border-[#5865F2]/40 transition-all cursor-pointer group/discord"
                    >
                        <div className="flex items-center gap-3">
                            <DiscordIcon className="w-5 h-5 text-[#5865F2] group-hover/discord:scale-110 transition-transform" />
                            <div className="flex flex-col">
                                <span className="text-xs font-bold text-gray-300 group-hover/discord:text-white">_.parth.3nx</span>
                                <span className="text-[10px] text-gray-500 font-mono">Send me a message</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/20 border border-white/5">
                            <ExternalLink size={10} className="text-gray-400 group-hover/discord:text-white" />
                            <span className="text-[10px] font-mono text-gray-400 group-hover/discord:text-white">
                                OPEN
                            </span>
                        </div>
                    </a>

                </div>
            </motion.div>
        </div>
    );
};

// Custom Discord Icon SVG
const DiscordIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 127.14 96.36" fill="currentColor">
        <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.11,77.11,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.89,105.89,0,0,0,126.6,80.22c1.24-23.23-13.28-47.54-18.9-72.15ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5.06-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
    </svg>
);

export default SocialsWidget;
