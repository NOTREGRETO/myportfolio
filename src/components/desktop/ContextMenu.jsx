import React, { useEffect, useRef } from 'react';
import { FolderPlus, FilePlus, Image, Settings, RefreshCw, Terminal, Trash2 } from 'lucide-react';

const ContextMenu = ({ x, y, onClose, onAction }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const items = [
    { label: 'Create Folder', icon: FolderPlus, action: 'create_folder' },
    { label: 'Create Document', icon: FilePlus, action: 'create_file' },
    { type: 'separator' },
    { label: 'Open Terminal Here', icon: Terminal, action: 'open_terminal' },
    { type: 'separator' },
    { label: 'Delete', icon: Trash2, action: 'delete', danger: true },
    { type: 'separator' },
    { label: 'Change Background', icon: Image, action: 'change_bg' },
    { label: 'Display Settings', icon: Settings, action: 'settings' },
  ];

  return (
    <div 
        ref={menuRef}
        className="fixed z-[100] w-56 bg-[#1e1e1e] border border-[#333] rounded-lg shadow-2xl py-1 animate-in fade-in zoom-in-95 duration-100 origin-top-left"
        style={{ top: y, left: x }}
    >
      {items.map((item, index) => {
        if (item.type === 'separator') {
            return <div key={index} className="h-px bg-[#333] my-1 mx-2" />;
        }
        return (
            <button
                key={index}
                className={`w-full text-left px-3 py-1.5 flex items-center space-x-3 hover:bg-[#2d2d2d] transition-colors group ${item.danger ? 'hover:bg-red-500/10' : ''}`}
                onClick={() => { onAction(item.action); onClose(); }}
            >
                <item.icon className={`w-4 h-4 ${item.danger ? 'text-red-400 group-hover:text-red-400' : 'text-gray-400 group-hover:text-kali-accent'}`} />
                <span className={`text-sm ${item.danger ? 'text-red-300 group-hover:text-red-200' : 'text-gray-200'}`}>{item.label}</span>
            </button>
        );
      })}
    </div>
  );
};

export default ContextMenu;
