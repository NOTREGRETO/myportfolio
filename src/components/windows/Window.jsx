import React, { useState, useRef, useEffect, useCallback } from 'react';
import { X, Minus, Square, Maximize2 } from 'lucide-react';
import { useWindowManager } from './WindowManager';

const Window = ({ window: windowData }) => {
  const { closeWindow, minimizeWindow, focusWindow } = useWindowManager();
  const { id, title, component, isMinimized, zIndex, icon: Icon } = windowData;
  
  const windowRef = useRef(null);
  
  // Dimensions and constraints
  const minWidth = 400;
  const minHeight = 300;
  const headerHeight = 40;

  // Working area info (relative to Desktop container)
  // Our container in Desktop.jsx is top-10 (40px) and left-16 (64px)
  // So x:0, y:0 inside our container is already the safe zone.

  const [isMaximized, setIsMaximized] = useState(false);
  const [windowState, setWindowState] = useState(() => {
    const width = 850;
    const height = 550;
    const workAreaWidth = window.innerWidth - 64;
    const workAreaHeight = window.innerHeight - 40;
    return {
      x: Math.max(20, (workAreaWidth - width) / 2),
      y: Math.max(20, (workAreaHeight - height) / 2),
      width,
      height
    };
  });
  
  const [preMaximizeState, setPreMaximizeState] = useState(null);
  const [isInteractionActive, setIsInteractionActive] = useState(false);

  // Focus helper
  const handleFocus = useCallback(() => focusWindow(id), [id, focusWindow]);

  // Maximize logic
  const toggleMaximize = useCallback(() => {
    if (isMaximized) {
      if (preMaximizeState) setWindowState(preMaximizeState);
      setIsMaximized(false);
    } else {
      setPreMaximizeState(windowState);
      setIsMaximized(true);
    }
    handleFocus();
  }, [isMaximized, preMaximizeState, windowState, handleFocus]);

  // --- DRAG LOGIC ---
  const startDrag = (e) => {
    if (isMaximized || e.button !== 0) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const startWinX = windowState.x;
    const startWinY = windowState.y;

    setIsInteractionActive(true);
    handleFocus();

    const onMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;
      
      const newX = startWinX + deltaX;
      const newY = startWinY + deltaY;

      // Clamp to parent container (Desktop safe zone)
      // Parent container is width: ScreenWidth-64, height: ScreenHeight-40
      const limitX = (window.innerWidth - 64) - windowState.width;
      const limitY = (window.innerHeight - 40) - windowState.height;

      setWindowState(prev => ({
        ...prev,
        x: Math.max(0, Math.min(newX, limitX)),
        y: Math.max(0, Math.min(newY, limitY))
      }));
    };

    const onMouseUp = () => {
      setIsInteractionActive(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  // --- RESIZE LOGIC ---
  const startResize = (e, direction) => {
    if (isMaximized || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = windowState.width;
    const startH = windowState.height;
    const startXPos = windowState.x;
    const startYPos = windowState.y;

    setIsInteractionActive(true);
    handleFocus();

    const onMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      setWindowState(prev => {
        let nW = prev.width;
        let nH = prev.height;
        let nX = prev.x;
        let nY = prev.y;

        if (direction.includes('right')) nW = Math.max(minWidth, startW + deltaX);
        if (direction.includes('bottom')) nH = Math.max(minHeight, startH + deltaY);
        
        if (direction.includes('left')) {
          const potentialW = startW - deltaX;
          if (potentialW >= minWidth) {
            nW = potentialW;
            nX = startXPos + deltaX;
          }
        }
        
        if (direction.includes('top')) {
          const potentialH = startH - deltaY;
          if (potentialH >= minHeight) {
            nH = potentialH;
            nY = startYPos + deltaY;
          }
        }

        // Final Clamping to Workspace
        nX = Math.max(0, nX);
        nY = Math.max(0, nY);
        const limitW = (window.innerWidth - 64) - nX;
        const limitH = (window.innerHeight - 40) - nY;
        nW = Math.min(nW, limitW);
        nH = Math.min(nH, limitH);

        return { x: nX, y: nY, width: nW, height: nH };
      });
    };

    const onMouseUp = () => {
      setIsInteractionActive(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  if (isMinimized) return null;

  const currentStyles = isMaximized ? {
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
    zIndex
  } : {
    left: `${windowState.x}px`,
    top: `${windowState.y}px`,
    width: `${windowState.width}px`,
    height: `${windowState.height}px`,
    zIndex
  };

  return (
    <div
      ref={windowRef}
      className={`absolute flex flex-col glass shadow-2xl pointer-events-auto
        ${isMaximized ? 'rounded-none' : 'rounded-xl overflow-hidden'}
        ${isInteractionActive ? 'transition-none' : 'transition-all duration-300 ease-out'}
      `}
      style={currentStyles}
      onMouseDownCapture={handleFocus}
    >
      {/* Resizing Zones */}
      {!isMaximized && (
        <div className="select-none">
          <div className="absolute top-0 left-0 w-2 h-2 cursor-nwse-resize z-50" onMouseDown={e => startResize(e, 'topleft')} />
          <div className="absolute top-0 right-0 w-2 h-2 cursor-nesw-resize z-50" onMouseDown={e => startResize(e, 'topright')} />
          <div className="absolute bottom-0 left-0 w-2 h-2 cursor-nesw-resize z-50" onMouseDown={e => startResize(e, 'bottomleft')} />
          <div className="absolute bottom-0 right-0 w-2 h-2 cursor-nwse-resize z-50" onMouseDown={e => startResize(e, 'bottomright')} />
          <div className="absolute top-0 left-2 right-2 h-1 cursor-ns-resize z-40" onMouseDown={e => startResize(e, 'top')} />
          <div className="absolute bottom-0 left-2 right-2 h-1 cursor-ns-resize z-40" onMouseDown={e => startResize(e, 'bottom')} />
          <div className="absolute left-0 top-2 bottom-2 w-1 cursor-ew-resize z-40" onMouseDown={e => startResize(e, 'left')} />
          <div className="absolute right-0 top-2 bottom-2 w-1 cursor-ew-resize z-40" onMouseDown={e => startResize(e, 'right')} />
        </div>
      )}

      {/* Header Bar */}
      <div 
        className={`flex items-center justify-between px-3 h-10 border-b border-white/5 bg-[#161b22]/90 backdrop-blur-md select-none
          ${isMaximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'}
        `}
        onMouseDown={startDrag}
        onDoubleClick={toggleMaximize}
      >
        <div className="flex items-center space-x-3 text-gray-300 pointer-events-none">
          {typeof Icon === 'string' ? (
            <img src={Icon} alt="" className="w-4 h-4" />
          ) : (
            Icon && <Icon className="w-4 h-4 text-kali-accent" />
          )}
          <span className="text-[11px] font-extrabold tracking-widest font-mono opacity-80 uppercase">{title}</span>
        </div>
        
        <div className="flex space-x-2 items-center" onMouseDown={e => e.stopPropagation()}>
          <button 
            onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
            className="w-3 h-3 rounded-full bg-white/10 hover:bg-yellow-400/50 flex items-center justify-center transition-colors group"
            title="Minimize"
          >
            <Minus className="w-2 h-2 text-gray-400 group-hover:text-white" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); toggleMaximize(); }}
            className="w-3 h-3 rounded-full bg-white/10 hover:bg-green-400/50 flex items-center justify-center transition-colors group"
            title="Maximize"
          >
            {isMaximized ? <Square className="w-2 h-2 text-gray-400 group-hover:text-white" /> : <Maximize2 className="w-2 h-2 text-gray-400 group-hover:text-white" />}
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
            className="w-3 h-3 rounded-full bg-white/10 hover:bg-red-500 flex items-center justify-center transition-colors group"
            title="Close"
          >
            <X className="w-2 h-2 text-gray-400 group-hover:text-white" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div 
        className="flex-1 overflow-auto bg-[#0d1117]/95 relative custom-scrollbar select-auto"
        style={{ pointerEvents: isInteractionActive ? 'none' : 'auto' }}
        data-lenis-prevent
      >
        {component}
        {isInteractionActive && <div className="absolute inset-0 z-50 bg-transparent" />}
      </div>
    </div>
  );
};

export default Window;
