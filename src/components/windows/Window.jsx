import React, { useState } from 'react';
import Draggable from 'react-draggable';
import { X, Minus, Square, Maximize2 } from 'lucide-react';
import { useWindowManager } from './WindowManager';
import { motion, AnimatePresence } from 'framer-motion';

const Window = ({ window }) => {
  const { closeWindow, minimizeWindow, focusWindow } = useWindowManager();
  const { id, title, component, isMinimized, zIndex, icon: Icon } = window;
  const [isMaximized, setIsMaximized] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Animation variants
  const variants = {
    initial: { opacity: 0, scale: 0.95, y: 10 },
    animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.2 } },
    exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.15 } }
  };

  if (isMinimized) return null;

  // Calculate center position
  const defaultX = Math.max(0, (window.innerWidth - 850) / 2);
  const defaultY = Math.max(0, (window.innerHeight - 550) / 2);

  return (
    <Draggable
      handle=".window-drag-handle"
      onStart={() => {
          focusWindow(id);
          setIsDragging(true);
          document.body.classList.add('dragging');
      }}
      onStop={() => {
          setIsDragging(false);
          document.body.classList.remove('dragging');
      }}
      bounds="parent"
      disabled={isMaximized}
      defaultPosition={{x: defaultX, y: defaultY}}
      position={isMaximized ? { x: 0, y: 0 } : undefined}
    >
      <motion.div 
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        className={`absolute flex flex-col glass overflow-hidden shadow-2xl transition-all duration-200 ease-out
            ${isMaximized ? 'w-full h-full rounded-none border-0 top-0 left-0' : 'w-[850px] h-[550px] rounded-lg'}
        `}
        style={{ zIndex }}
        onMouseDown={() => focusWindow(id)}
      >
        {/* Header Bar */}
        <div 
            className="window-header window-drag-handle h-10 bg-gradient-to-r from-[#1a1a1a] to-[#252525] flex items-center justify-between px-4 cursor-default select-none border-b border-white/5"
            onDoubleClick={() => setIsMaximized(!isMaximized)}
        >
          <div className="flex items-center space-x-3 text-gray-300">
             {typeof Icon === 'string' ? (
                 <img src={Icon} alt="" className="w-4 h-4" />
             ) : (
                 Icon && <Icon className="w-4 h-4 text-kali-accent" />
             )}
             <span className="text-sm font-medium tracking-wide font-mono opacity-90">{title}</span>
          </div>
          <div className="flex space-x-3 items-center">
            <button 
                onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
                className="w-3.5 h-3.5 rounded-full bg-[#2f343f] hover:bg-gray-500 border border-transparent transition-colors flex items-center justify-center group"
            >
                <Minus className="w-2 h-2 text-transparent group-hover:text-white" />
            </button>
            <button 
                onClick={() => setIsMaximized(!isMaximized)}
                className="w-3.5 h-3.5 rounded-full bg-[#2f343f] hover:bg-gray-500 border border-transparent transition-colors flex items-center justify-center group"
            >
                {isMaximized ? <Square className="w-2 h-2 text-transparent group-hover:text-white" /> : <Maximize2 className="w-2 h-2 text-transparent group-hover:text-white" />}
            </button>
            <button 
                onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
                className="w-3.5 h-3.5 rounded-full bg-[#2f343f] hover:bg-red-500 border border-transparent transition-colors flex items-center justify-center group"
            >
                <X className="w-2 h-2 text-transparent group-hover:text-white" />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div 
            className="flex-1 overflow-auto bg-[#0d1117]/95 relative"
            style={{ pointerEvents: isDragging ? 'none' : 'auto' }}
        >
            {component}
            {/* Drag Overlay - Ensures mouse events don't get trapped in iframes */}
            {isDragging && <div className="absolute inset-0 z-50 bg-transparent" />}
        </div>
      </motion.div>
    </Draggable>
  );
};

export default Window;
