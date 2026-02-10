import React from 'react';

const ImageViewer = ({ src, name }) => {
  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] text-gray-200 relative">
       <div className="h-full flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]">
          {src ? (
             <img src={src} alt={name} className="max-w-full max-h-full object-contain shadow-2xl" />
          ) : (
              <div className="text-gray-500">No Image Selected</div>
          )}
       </div>
       <div className="absolute bottom-4 left-0 w-full text-center">
            <span className="bg-black/50 px-3 py-1 rounded text-sm backdrop-blur-md">{name || 'Image Viewer'}</span>
       </div>
    </div>
  );
};
export default ImageViewer;
