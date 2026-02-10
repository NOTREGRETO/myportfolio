import React, { createContext, useContext, useState } from 'react';

const WindowContext = createContext();

export const useWindowManager = () => useContext(WindowContext);

export const WindowProvider = ({ children }) => {
  const [windows, setWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [zIndexCounter, setZIndexCounter] = useState(1);
  const [resolution, setResolution] = useState('1920 x 1080 (16:9)');
  const [activeWorkspace, setActiveWorkspace] = useState(1);
  const [brightness, setBrightness] = useState(100);

  const openWindow = (appId, title, component, icon) => {
    const id = Date.now().toString();
    const newWindow = {
      id,
      appId,
      title,
      component,
      icon,
      isMinimized: false,
      zIndex: zIndexCounter + 1,
      workspaceId: activeWorkspace, // Assign to current workspace
    };
    setWindows([...windows, newWindow]);
    setActiveWindowId(id);
    setZIndexCounter(zIndexCounter + 1);
  };

  const closeWindow = (id) => {
    setWindows(windows.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (id) => {
    setWindows(windows.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    if (activeWindowId === id) {
        setActiveWindowId(null);
    }
  };

  const restoreWindow = (id) => {
    setWindows(windows.map(w => w.id === id ? { ...w, isMinimized: false, zIndex: zIndexCounter + 1 } : w));
    setActiveWindowId(id);
    setZIndexCounter(zIndexCounter + 1);
  };

  const focusWindow = (id) => {
    const win = windows.find(w => w.id === id);
    if (!win) return;
    if (activeWindowId === id) return;

    setWindows(windows.map(w => w.id === id ? { ...w, zIndex: zIndexCounter + 1, isMinimized: false } : w));
    setActiveWindowId(id);
    setZIndexCounter(zIndexCounter + 1);
  };

  return (
    <WindowContext.Provider value={{ 
        windows, 
        activeWindowId, 
        openWindow, 
        closeWindow, 
        minimizeWindow, 
        restoreWindow, 
        focusWindow,
        activeWorkspace,
        setActiveWorkspace: (id) => setActiveWorkspace(id),
        resolution,
        setResolution,
        brightness,
        setBrightness
    }}>
      {children}
    </WindowContext.Provider>
  );
};
