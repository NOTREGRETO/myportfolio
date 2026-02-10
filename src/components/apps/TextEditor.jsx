import React, { useRef } from 'react';
import Editor from '@monaco-editor/react';

const TextEditor = ({ content = "// Welcome to VS Code (Web Edition)\n// Edit your code here..." }) => {
  const editorRef = useRef(null);

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor;
  }

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] text-gray-200">
      {/* Menu Bar - Draggable */}
      <div className="window-drag-handle flex items-center space-x-4 px-2 py-1 bg-[#2d2d2d] text-xs border-b border-[#3e3e42] select-none h-8">
        <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" alt="VS" className="w-4 h-4 mr-2" />
        <span className="cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">File</span>
        <span className="cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">Edit</span>
        <span className="cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">Selection</span>
        <span className="cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">View</span>
        <span className="cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">Go</span>
        <span className="cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">Run</span>
        <span className="cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">Terminal</span>
        <span className="cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">Help</span>
      </div>
      
      {/* Monaco Editor Area */}
      <div className="flex-1 overflow-hidden relative">
         <Editor
           height="100%"
           defaultLanguage="javascript"
           defaultValue={content}
           theme="vs-dark"
           onMount={handleEditorDidMount}
           options={{
             minimap: { enabled: true },
             fontSize: 14,
             wordWrap: 'on',
             automaticLayout: true,
             padding: { top: 10 }
           }}
         />
      </div>
      
      {/* Status Bar */}
      <div className="h-6 bg-[#007acc] text-white flex items-center justify-between px-3 text-xs select-none">
        <div className="flex space-x-3">
             <span>main*</span>
             <span>0 errors</span>
        </div>
        <div className="flex space-x-4">
            <span>Ln 1, Col 1</span>
            <span>Spaces: 4</span>
            <span>UTF-8</span>
            <span>JavaScript</span>
            <span>Prettier</span>
        </div>
      </div>
    </div>
  );
};

export default TextEditor;
