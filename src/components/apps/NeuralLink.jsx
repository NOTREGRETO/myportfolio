import React, { useEffect, useRef, useState } from 'react';

const NeuralLink = () => {
    const canvasRef = useRef(null);
    const [selectedNode, setSelectedNode] = useState(null);

    // Initial Nodes Data
    const nodes = useRef([
        { id: 1, x: 400, y: 300, label: "YOU (Operator)", type: "root" },
        { id: 2, x: 600, y: 200, label: "Target: 192.168.1.15", type: "server" },
        { id: 3, x: 650, y: 400, label: "Gateway: 192.168.1.1", type: "router" },
        { id: 4, x: 200, y: 250, label: "Proxy Chain #1", type: "node" },
        { id: 5, x: 100, y: 350, label: "Proxy Chain #2", type: "node" },
    ]);

    const links = useRef([
        { source: 1, target: 4 },
        { source: 4, target: 5 },
        { source: 1, target: 3 },
        { source: 3, target: 2 },
    ]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Populate more random nodes for effect
        if (nodes.current.length < 15) {
             for (let i = 0; i < 10; i++) {
                 const centerX = 400;
                 const centerY = 300;
                 const angle = Math.random() * Math.PI * 2;
                 const radius = 150 + Math.random() * 200;
                 nodes.current.push({
                     id: 5 + i,
                     x: centerX + Math.cos(angle) * radius,
                     y: centerY + Math.sin(angle) * radius,
                     label: `Node_${Math.floor(Math.random()*999)}`,
                     type: "host"
                 });
                 // Link back to something
                 links.current.push({
                     source: Math.floor(Math.random() * 5) + 1,
                     target: 5 + i
                 });
             }
        }

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw Links
            ctx.lineWidth = 1;
            links.current.forEach(link => {
                const source = nodes.current.find(n => n.id === link.source);
                const target = nodes.current.find(n => n.id === link.target);
                if (source && target) {
                    ctx.beginPath();
                    ctx.moveTo(source.x, source.y);
                    ctx.lineTo(target.x, target.y);
                    ctx.strokeStyle = "rgba(0, 255, 65, 0.2)";
                    ctx.stroke();

                    // Optional: Moving data packet
                    const time = Date.now() / 1000;
                    const progress = (time % 2) / 2; // 0 to 1
                    const packX = source.x + (target.x - source.x) * progress;
                    const packY = source.y + (target.y - source.y) * progress;
                    
                    ctx.beginPath();
                    ctx.arc(packX, packY, 2, 0, Math.PI * 2);
                    ctx.fillStyle = "#fff";
                    ctx.fill();
                }
            });

            // Draw Nodes
            nodes.current.forEach(node => {
                // Glow
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.type === 'root' ? 15 : 8, 0, Math.PI * 2);
                ctx.fillStyle = node.type === 'root' ? "rgba(0, 100, 255, 0.8)" : (node.id === selectedNode?.id ? "rgba(255, 255, 0, 0.8)" : "rgba(0, 255, 65, 0.5)");
                ctx.fill();

                // Ring
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.type === 'root' ? 20 : 12, 0, Math.PI * 2);
                ctx.strokeStyle = node.id === selectedNode?.id ? "#ffff00" : "rgba(0, 255, 65, 0.3)";
                ctx.stroke();

                // Text
                if (node.id === selectedNode?.id || node.type === 'root' || node.type === 'server') {
                    ctx.fillStyle = "#fff";
                    ctx.font = "10px monospace";
                    ctx.fillText(node.label, node.x + 15, node.y + 4);
                }
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => cancelAnimationFrame(animationFrameId);
    }, [selectedNode]);

    const handleCanvasClick = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Simple hit detection
        const clicked = nodes.current.find(node => {
            const dist = Math.sqrt((node.x - x) ** 2 + (node.y - y) ** 2);
            return dist < 20;
        });

        setSelectedNode(clicked || null);
    };

    return (
        <div className="h-full bg-black text-green-500 font-mono relative overflow-hidden flex flex-col">
            <div className="absolute top-4 left-4 z-10 p-2 bg-black/60 border border-green-500/30 rounded backdrop-blur">
                <h2 className="text-lg font-bold text-white mb-1">NEURAL LINK v1.0</h2>
                <div className="text-xs text-green-400">
                    STATUS: <span className="animate-pulse text-green-200">ACTIVE SCANNING</span>
                </div>
                {selectedNode && (
                     <div className="mt-2 pt-2 border-t border-green-500/20 text-xs">
                         <div className="text-white font-bold">NODE: {selectedNode.label}</div>
                         <div>TYPE: {selectedNode.type.toUpperCase()}</div>
                         <div>STATUS: ONLINE</div>
                         <button className="mt-2 w-full bg-green-900/40 hover:bg-green-700/50 text-green-200 border border-green-500/50 py-1 px-2 rounded">
                             INITIATE SCAN
                         </button>
                     </div>
                )}
            </div>

            <canvas 
                ref={canvasRef}
                width={800} // Ideally dynamic
                height={600}
                className="w-full h-full cursor-crosshair"
                onClick={handleCanvasClick}
            />

            <div className="absolute bottom-0 w-full bg-green-900/10 border-t border-green-500/30 p-2 text-[10px] flex justify-between">
                 <span>NODES DETECTED: {nodes.current.length}</span>
                 <span>TOPOLOGY: MESH</span>
                 <span>LATENCY: 4ms</span>
            </div>
        </div>
    );
};

export default NeuralLink;
