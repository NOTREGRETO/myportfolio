import React, { useState, useEffect } from 'react';
import { Folder, FileText, Image, Music, Film, Download, ArrowUp, Home, Globe, File, Shield } from 'lucide-react';
import { useWindowManager } from '../windows/WindowManager';
import TextEditor from './TextEditor';
import ImageViewer from './ImageViewer';
import Browser from './Browser';
import CVViewer from './CVViewer';
import NmapViewer from './NmapViewer';
import CVPreviewWidget from '../widgets/CVPreviewWidget';
import ProjectPreviewWidget from '../widgets/ProjectPreviewWidget';

const fileSystem = {
    '/home/kali': [
        { name: 'Desktop', icon: Folder, type: 'dir' },
        { name: 'Documents', icon: Folder, type: 'dir' },
        { name: 'Downloads', icon: Download, type: 'dir' },
        { name: 'Pictures', icon: Image, type: 'dir' },
        { name: 'Projects', icon: Folder, type: 'dir' },
        { name: 'Videos', icon: Film, type: 'dir' },
    ],
    '/home/kali/Desktop': [
        { name: 'Projects', icon: Folder, type: 'dir' },
        { name: 'My CV', icon: Folder, type: 'dir' },
        { name: 'README.txt', icon: FileText, type: 'file', content: 'Welcome to Kali Linux Portfolio!' }
    ],
    '/home/kali/Desktop/Projects': [
        { name: 'PixelMoviies', icon: Globe, type: 'link', url: 'https://pixelmoviies.vercel.app/' },
        { name: 'WinoraaGlobal', icon: Globe, type: 'link', url: 'https://www.winoraaglobal.com/' }
    ],
    '/home/kali/Desktop/My CV': [
        { 
            name: 'Parth_Arora_CV.pdf', 
            icon: File, 
            type: 'file' 
        }
    ],
    '/home/kali/Documents': [
        { name: 'Project_Alpha.docx', icon: FileText, type: 'file' },
        { name: 'Report.pdf', icon: FileText, type: 'file' }
    ],
    '/home/kali/Pictures': [
        { name: 'kali-wallpaper.png', icon: Image, type: 'file', src: 'https://www.kali.org/images/kali-dragon-icon.svg' },
        { name: 'screenshot.png', icon: Image, type: 'file', src: 'https://via.placeholder.com/800x600.png?text=Screenshot' }
    ],
    '/home/kali/Downloads': [
        { name: 'kali-linux-2024.4-installer-amd64.iso', icon: Download, type: 'file' },
        { name: 'tor-browser-linux.tar.xz', icon: Download, type: 'file' }
    ],
    '/home/kali/Music': [
        { name: 'hackers_soundtrack.mp3', icon: Music, type: 'file' }
    ],
    '/home/kali/Videos': [
        { name: 'mr_robot_s01e01.mkv', icon: Film, type: 'file' }
    ],
    '/home/kali/Projects': [
        { name: 'react-portfolio', icon: Folder, type: 'dir' },
        { name: 'python-scripts', icon: Folder, type: 'dir' }
    ],
    '/trash': [
        { name: 'deleted_secret.txt', icon: FileText, type: 'file', content: 'This file was deleted.' }
    ]
};

const Explorer = ({ initialPath = '/home/kali' }) => {
  const [currentPath, setCurrentPath] = useState(initialPath);
  const { openWindow } = useWindowManager();

  useEffect(() => {
    setCurrentPath(initialPath);
  }, [initialPath]);
  
  const files = fileSystem[currentPath] || [];

  const handleNavigate = (path) => {
      if (fileSystem[path]) {
          setCurrentPath(path);
      }
  };

  const handleUp = () => {
      const parts = currentPath.split('/');
      if (parts.length > 2) { 
          parts.pop();
          handleNavigate(parts.join('/'));
      }
  };

  const handleItemClick = (file) => {
      if (file.type === 'dir') {
          handleNavigate(`${currentPath === '/' ? '' : currentPath}/${file.name}`);
      } else if (file.type === 'link') {
          openWindow('browser', file.name, <Browser initialUrl={file.url} />, Globe);
      } else {
          if (file.name.endsWith('.txt') || file.name.endsWith('.md')) {
             openWindow('text-editor', file.name, <TextEditor content={file.content} />, FileText);
          } else if (file.name.endsWith('.png') || file.name.endsWith('.jpg')) {
             openWindow('image-viewer', file.name, <ImageViewer src={file.src} name={file.name} />, Image);
          } else if (file.name.endsWith('.pdf')) {
             if (file.name.includes('Nmap')) {
                openWindow('nmap-viewer', file.name, <NmapViewer />, File);
             } else {
                openWindow('cv-viewer', file.name, <CVViewer />, File);
             }
          } else {
             openWindow('text-editor', file.name, <TextEditor content={`Binary content of ${file.name}`} />, FileText);
          }
      }
  };


  return (
    <div className="h-full bg-[#0d1117] text-gray-200 flex flex-col font-sans select-none overflow-hidden">
        {/* Toolbar */}
        <div className="bg-[#161b22] p-2 border-b border-white/5 flex space-x-2 text-sm items-center shadow-lg relative z-10">
            <div className="flex space-x-1">
                <button onClick={handleUp} className="p-1 hover:bg-white/10 rounded text-gray-400 transition-colors"><ArrowUp className="w-4 h-4"/></button>
                <button onClick={() => setCurrentPath('/home/kali')} className="p-1 hover:bg-white/10 rounded text-gray-400 transition-colors"><Home className="w-4 h-4"/></button>
            </div>
            <div className="flex-1 bg-black/40 px-3 py-1 rounded border border-white/10 flex items-center text-xs text-gray-400 font-mono">
                <span className="opacity-50 mr-2">$ cd</span>
                <span>{currentPath}</span>
            </div>
        </div>

        {/* Main View */}
        <div className="flex-1 flex flex-col overflow-hidden">
            {/* File Grid */}
            <div className="flex-1 p-6 overflow-y-auto">
                    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-8 content-start">
                        {files.length > 0 ? files.map((f, i) => {
                            let icon3d = "https://img.icons8.com/3d-fluency/94/file.png";
                            let iconFallback = "https://img.icons8.com/fluency/96/file.png";
                            
                            if (f.type === 'dir') {
                                icon3d = "https://img.icons8.com/3d-fluency/94/folder-invoices--v1.png";
                                iconFallback = "https://img.icons8.com/fluency/96/folder-invoices.png";
                            }
                            if (f.type === 'link') {
                                icon3d = "https://img.icons8.com/3d-fluency/94/globe.png";
                                iconFallback = "https://img.icons8.com/fluency/96/globe.png";
                            }
                            if (f.name.endsWith('.pdf')) {
                                icon3d = "https://img.icons8.com/3d-fluency/94/pdf-file.png";
                                iconFallback = "https://img.icons8.com/fluency/96/pdf.png";
                            }
                            if (f.name.endsWith('.txt')) {
                                icon3d = "https://img.icons8.com/3d-fluency/94/txt.png";
                                iconFallback = "https://img.icons8.com/fluency/96/txt.png";
                            }
                            if (f.name.endsWith('.png') || f.name.endsWith('.jpg')) {
                                icon3d = "https://img.icons8.com/3d-fluency/94/image.png";
                                iconFallback = "https://img.icons8.com/fluency/96/image.png";
                            }

                            return (
                                <div 
                                    key={i} 
                                    onDoubleClick={() => handleItemClick(f)}
                                    className="flex flex-col items-center hover:bg-white/5 p-4 rounded-2xl cursor-pointer transition-all duration-300 group border border-transparent hover:border-white/5 relative overflow-hidden"
                                >
                                    <div className="relative mb-3 transform transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 flex items-center justify-center w-14 h-14">
                                        {/* Icon Fallback (Initial) */}
                                        <div className="absolute inset-0 flex items-center justify-center text-lg font-black text-gray-700 bg-white/5 rounded-xl opacity-40 group-hover:opacity-100 uppercase">
                                            {f.name.charAt(0)}
                                        </div>

                                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1.5 bg-black/40 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <img 
                                            src={icon3d} 
                                            alt=""
                                            className="w-14 h-14 relative z-10 drop-shadow-[0_8px_8px_rgba(0,0,0,0.4)]" 
                                            onError={(e) => { e.target.style.display = 'none'; }}
                                        />
                                    </div>
                                    <span className="text-[10px] mt-2 text-center font-black tracking-widest text-gray-500 w-full truncate px-1 group-hover:text-white transition-colors uppercase leading-tight relative z-10">{f.name}</span>
                                </div>
                            );
                        }) : (
                            <div className="col-span-full flex flex-col items-center justify-center py-20 opacity-40">
                                <img src="https://img.icons8.com/3d-fluency/94/nothing-found.png" className="w-16 h-16 mb-4 filter grayscale" />
                                <span className="text-sm font-bold uppercase tracking-widest text-gray-600">Zero data detected in sector</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        
        {/* Status Bar */}
        <div className="h-7 bg-[#161b22] border-t border-white/5 flex items-center justify-between px-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest relative z-10">
            <div className="flex items-center gap-4">
                <span>{files.length} ITEMS DETECTED</span>
                <span className="w-1 h-3 bg-white/10"></span>
                <span>DISK SPACE: 12.4 GB FREE</span>
            </div>
            <div className="flex items-center gap-2 text-blue-500 opacity-60">
                <Shield className="w-3 h-3" />
                <span>Encrypted Path</span>
            </div>
        </div>
    </div>
  );
};

export default Explorer;
