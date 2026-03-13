import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function CityGridVisualization({ intersections, roads, vehicles, onIntersectionClick }) {
  const svgRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.95 : 1.05;
    setScale((prev) => Math.min(Math.max(prev * delta, 0.5), 3));
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    setIsPanning(true);
    setStartPan({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!isPanning) return;
    setPan({ x: e.clientX - startPan.x, y: e.clientY - startPan.y });
  };

  const handleMouseUp = () => setIsPanning(false);

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const densityColor = (density) => {
    if (density < 0.3) return '#00FFFF';
    if (density < 0.6) return '#5E6AD2';
    return '#FF00FF';
  };

  return (
    <div className="w-full h-full bg-[#000000] font-['JetBrains_Mono'] rounded-2xl overflow-hidden shadow-[0_0_20px_#00FFFF40] select-none">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#00FFFF40]">
        <div className="flex items-center gap-3">
          <Icon name="Cpu" className="w-5 h-5 text-[#00FFFF]" />
          <span className="text-white text-sm uppercase tracking-widest">Grid Control</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#00FFFF]" /><span>Low</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#5E6AD2]" /><span>Medium</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#FF00FF]" /><span>High</span></div>
        </div>
      </div>

      <div
        ref={svgRef}
        className="relative w-full h-full cursor-grab active:cursor-grabbing"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
      >
        <svg width="100%" height="100%" viewBox="0 0 1200 800" className="absolute inset-0" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})` }}>
          <defs>
            <filter id="neon" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#00FFFF" floodOpacity="0.8" /></filter>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="coloredBlur" /><feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <rect width="1200" height="800" fill="#000" />
          {roads.map((road) => (
            <motion.line key={road.id} x1={road.x1} y1={road.y1} x2={road.x2} y2={road.y2} stroke="#1F2937" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: 'easeOut' }} />
          ))}
          <AnimatePresence>
            {intersections.map((node) => (
              <motion.g key={node.id}>
                <motion.circle cx={node.x} cy={node.y} r="12" fill={densityColor(node.density)} stroke="#000" strokeWidth="2" className="cursor-pointer" onClick={() => onIntersectionClick(node)} whileHover={{ scale: 1.3 }} whileTap={{ scale: 0.95 }} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 300 }} style={{ filter: 'url(#neon)' }} />
                {node.signal === 'green' && (
                  <motion.circle cx={node.x} cy={node.y} r="18" fill="none" stroke="#00FF00" strokeWidth="2" strokeDasharray="4 4" animate={{ strokeDashoffset: [0, -8] }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
                )}
              </motion.g>
            ))}
          </AnimatePresence>
          <AnimatePresence>
            {vehicles.map((v) => (
              <motion.g key={v.id}>
                <motion.circle cx={v.x} cy={v.y} r="5" fill={v.type === 'emergency' ? '#FF073A' : '#00FFFF'} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.3 }} style={{ filter: v.type === 'emergency' ? 'url(#glow)' : 'url(#neon)' }} />
                {v.type === 'emergency' && (
                  <motion.text x={v.x + 10} y={v.y - 8} fill="#FF073A" fontSize="10" fontFamily="JetBrains Mono" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>EMRG</motion.text>
                )}
              </motion.g>
            ))}
          </AnimatePresence>
        </svg>
      </div>

      <div className="absolute bottom-4 right-4 flex items-center gap-3 text-xs text-gray-400">
        <button onClick={() => setScale((s) => Math.min(s * 1.2, 3))} className="px-3 py-2 bg-[#111] border border-[#00FFFF40] rounded-2xl text-[#00FFFF] hover:bg-[#00FFFF20] active:scale-95 transition-all"><Icon name="ZoomIn" className="w-4 h-4" /></button>
        <button onClick={() => setScale((s) => Math.max(s * 0.8, 0.5))} className="px-3 py-2 bg-[#111] border border-[#00FFFF40] rounded-2xl text-[#00FFFF] hover:bg-[#00FFFF20] active:scale-95 transition-all"><Icon name="ZoomOut" className="w-4 h-4" /></button>
        <button onClick={() => { setScale(1); setPan({ x: 0, y: 0 }); }} className="px-3 py-2 bg-[#111] border border-[#00FFFF40] rounded-2xl text-[#00FFFF] hover:bg-[#00FFFF20] active:scale-95 transition-all"><Icon name="RotateCcw" className="w-4 h-4" /></button>
      </div>
    </div>
  );
}