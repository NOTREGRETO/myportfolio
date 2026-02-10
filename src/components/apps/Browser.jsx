import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, X, Globe, Star } from 'lucide-react';

const Browser = ({ initialUrl }) => {
  const [url, setUrl] = useState(initialUrl || 'https://www.google.com/webhp?igu=1'); // 'igu=1' allows Google to work in some iframes

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
        let inputUrl = e.target.value;
        if (!inputUrl.startsWith('http')) {
            inputUrl = 'https://' + inputUrl;
        }
        setUrl(inputUrl);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#2b2a33]">
        {/* Tabs Bar */}
        <div className="window-drag-handle h-9 flex items-end px-2 pt-1 space-x-1 bg-[#1c1b22] select-none">
            <div className="flex-1 max-w-[200px] h-8 bg-[#2b2a33] rounded-t-lg flex items-center px-3 text-xs text-white relative group border-t border-x border-white/10">
                <Globe className="w-3 h-3 mr-2 text-blue-400" />
                <span className="truncate flex-1">New Tab</span>
                <div onMouseDown={e => e.stopPropagation()} className="p-0.5 hover:bg-white/20 rounded cursor-pointer ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-3 h-3" />
                </div>
            </div>
             <div className="p-1 hover:bg-white/10 rounded cursor-pointer text-gray-400" onMouseDown={e => e.stopPropagation()}>
                <X className="w-4 h-4 rotate-45" />
            </div>
        </div>

        {/* Navigation Bar */}
        <div className="h-10 bg-[#2b2a33] flex items-center px-2 space-x-2 border-b border-black/20 shadow-md z-10">
             <button className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4"/></button>
             <button className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"><ArrowRight className="w-4 h-4"/></button>
             <button className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"><RotateCw className="w-3.5 h-3.5"/></button>
             
             <div className="flex-1 bg-[#1c1b22] h-8 rounded-md border border-transparent focus-within:border-blue-500 flex items-center px-3 transition-colors">
                 <Globe className="w-3 h-3 text-gray-500 mr-2" />
                 <input 
                    type="text" 
                    defaultValue={url}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent text-white text-xs outline-none"
                    onFocus={(e) => e.target.select()}
                 />
                 <Star className="w-3 h-3 text-gray-500 ml-2 hover:text-yellow-400 cursor-pointer" />
             </div>
        </div>
        
        {/* Web View */}
        <div className="flex-1 bg-white relative">
            <iframe 
                src={url} 
                className="w-full h-full border-none" 
                title="Browser" 
                sandbox="allow-scripts allow-same-origin allow-forms"
            />
            {/* Overlay if iframe fails to load or for visuals */}
            <div className="absolute inset-0 pointer-events-none bg-black/5"></div>
        </div>
    </div>
  );
};
export default Browser;
