import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, X, Globe, Star, Plus } from 'lucide-react';

const Browser = ({ initialUrl }) => {
  const [tabs, setTabs] = useState([
    { id: 1, title: 'New Tab', url: initialUrl || 'https://www.google.com/webhp?igu=1' }
  ]);
  const [activeTabId, setActiveTabId] = useState(1);
  const [inputValue, setInputValue] = useState('');

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  useEffect(() => {
    if (activeTab) {
        setInputValue(activeTab.url);
    }
  }, [activeTabId, activeTab]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
        let url = e.target.value;
        if (!url.startsWith('http')) {
            url = 'https://' + url;
        }
        updateActiveTabUrl(url);
    }
  };

  const updateActiveTabUrl = (url) => {
    setTabs(prev => prev.map(tab => 
        tab.id === activeTabId ? { ...tab, url: url } : tab
    ));
    setInputValue(url); // Update input immediately
  };

  const addTab = () => {
    const newId = Math.max(...tabs.map(t => t.id), 0) + 1;
    const newTab = { id: newId, title: 'New Tab', url: 'https://www.google.com/webhp?igu=1' };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
  };

  const closeTab = (e, id) => {
    e.stopPropagation();
    if (tabs.length === 1) return; // Don't close the last tab

    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);

    if (id === activeTabId) {
        const index = tabs.findIndex(t => t.id === id);
        // Try to go to the previous tab, or the next one if it was the first
        const newActiveTab = newTabs[index - 1] || newTabs[0];
        setActiveTabId(newActiveTab.id);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#2b2a33]">
        {/* Tabs Bar */}
        <div className="window-drag-handle h-9 flex items-end px-2 pt-1 space-x-1 bg-[#1c1b22] select-none overflow-x-auto scrollbar-none">
            {tabs.map(tab => (
                <div 
                    key={tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`flex-1 max-w-[200px] h-8 rounded-t-lg flex items-center px-3 text-xs text-white relative group border-t border-x border-white/10 cursor-pointer transition-colors ${activeTabId === tab.id ? 'bg-[#2b2a33]' : 'bg-[#1c1b22] hover:bg-white/5'}`}
                >
                    <Globe className={`w-3 h-3 mr-2 ${activeTabId === tab.id ? 'text-blue-400' : 'text-gray-500'}`} />
                    <span className="truncate flex-1">{tab.title}</span>
                    <div 
                        onMouseDown={(e) => closeTab(e, tab.id)} 
                        className="p-0.5 hover:bg-white/20 rounded cursor-pointer ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <X className="w-3 h-3" />
                    </div>
                </div>
            ))}
            
             <div 
                className="p-1 hover:bg-white/10 rounded cursor-pointer text-gray-400 flex items-center justify-center transform active:scale-90 transition-transform" 
                onMouseDown={e => e.stopPropagation()}
                onClick={addTab}
                title="Open a new tab"
            >
                <Plus className="w-4 h-4" />
            </div>
        </div>

        {/* Navigation Bar */}
        <div className="h-10 bg-[#2b2a33] flex items-center px-2 space-x-2 border-b border-black/20 shadow-md z-10">
             <button className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4"/></button>
             <button className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"><ArrowRight className="w-4 h-4"/></button>
             {/* Reload button refreshes the iframe by forcing a re-render or just resetting url? 
                 Simple reload: just re-set the url to itself (iframe might not detect change) or key toggle. 
                 For now, just a visual button. */}
             <button 
                className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                onClick={() => {
                    const currentUrl = activeTab?.url;
                    // Force reload by briefly setting to empty or handling key
                    const iframe = document.getElementById(`iframe-${activeTabId}`);
                    if(iframe) iframe.src = iframe.src;
                }}
             >
                 <RotateCw className="w-3.5 h-3.5"/>
             </button>
             
             <div className="flex-1 bg-[#1c1b22] h-8 rounded-md border border-transparent focus-within:border-blue-500 flex items-center px-3 transition-colors">
                 <Globe className="w-3 h-3 text-gray-500 mr-2" />
                 <input 
                    type="text" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent text-white text-xs outline-none"
                    onFocus={(e) => e.target.select()}
                 />
                 <Star className="w-3 h-3 text-gray-500 ml-2 hover:text-yellow-400 cursor-pointer" />
             </div>
        </div>
        
        {/* Web View */}
        <div className="flex-1 bg-white relative">
            {/* We can either render just the active iframe or keep all mounted (heavy).
                Keeping all mounted preserves state (like scroll position, form data) when switching.
                Given it's a "simulated" browser, keeping them mounted but hidden is better UX.
            */}
            {tabs.map(tab => (
                <iframe 
                    key={tab.id}
                    id={`iframe-${tab.id}`}
                    src={tab.url} 
                    className={`w-full h-full border-none ${activeTabId === tab.id ? 'block' : 'hidden'}`}
                    title={`Browser Tab ${tab.id}`}
                    sandbox="allow-scripts allow-same-origin allow-forms"
                />
            ))}
            {/* Overlay if iframe fails to load or for visuals */}
            <div className={`absolute inset-0 pointer-events-none bg-black/5 ${tabs.length === 0 ? 'block' : 'hidden'}`}></div>
        </div>
    </div>
  );
};
export default Browser;
