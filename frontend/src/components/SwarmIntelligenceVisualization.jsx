import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function SwarmIntelligenceVisualization({ communicationGraph, trails, decisionData }) {
  const svgRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState(null);
  const [activeTrail, setActiveTrail] = useState(null);

  const nodes = communicationGraph?.nodes || [];
  const edges = communicationGraph?.edges || [];
  const trailPaths = trails || [];
  const decisions = decisionData || [];

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale((prev) => Math.min(Math.max(prev * delta, 0.5), 3));
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.addEventListener('wheel', handleWheel, { passive: false });
    return () => svg.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div className="w-full h-full bg-[#000000] text-white font-['JetBrains_Mono'] overflow-hidden select-none">
      <div className="absolute top-4 left-4 z-20 flex items-center gap-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="px-4 py-2 rounded-2xl bg-[#00FFFF]/10 border border-[#00FFFF]/30 backdrop-blur"
        >
          <div className="text-xs text-[#00FFFF]/70">Swarm Nodes</div>
          <div className="text-lg font-bold text-[#00FFFF]">{nodes.length}</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="px-4 py-2 rounded-2xl bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 backdrop-blur"
        >
          <div className="text-xs text-[#5E6AD2]/70">Active Trails</div>
          <div className="text-lg font-bold text-[#5E6AD2]">{trailPaths.length}</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="px-4 py-2 rounded-2xl bg-white/5 border border-white/20 backdrop-blur"
        >
          <div className="text-xs text-white/70">Decisions/sec</div>
          <div className="text-lg font-bold text-white">{decisions.length}</div>
        </motion.div>
      </div>

      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setScale(1)}
          className="px-3 py-2 rounded-2xl bg-[#00FFFF]/10 border border-[#00FFFF]/30 text-[#00FFFF] hover:bg-[#00FFFF]/20 transition-all duration-300"
        >
          <Icon name="ZoomIn" size={16} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOffset({ x: 0, y: 0 })}
          className="px-3 py-2 rounded-2xl bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 text-[#5E6AD2] hover:bg-[#5E6AD2]/20 transition-all duration-300"
        >
          <Icon name="Move" size={16} />
        </motion.button>
      </div>

      <svg
        ref={svgRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="trailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00FFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#00FFFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00FFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform={`translate(${offset.x}, ${offset.y}) scale(${scale})`}>
          <AnimatePresence>
            {edges.map((edge, idx) => {
              const source = nodes.find((n) => n.id === edge.source);
              const target = nodes.find((n) => n.id === edge.target);
              if (!source || !target) return null;
              return (
                <motion.line
                  key={`edge-${idx}`}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke="#5E6AD2"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ duration: 1.2, delay: idx * 0.1 }}
                />
              );
            })}
          </AnimatePresence>

          <AnimatePresence>
            {trailPaths.map((trail, idx) => (
              <motion.path
                key={`trail-${idx}`}
                d={trail.path}
                fill="none"
                stroke="url(#trailGradient)"
                strokeWidth="2"
                filter="url(#glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                onMouseEnter={() => setActiveTrail(idx)}
                onMouseLeave={() => setActiveTrail(null)}
                className="cursor-pointer"
              />
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {nodes.map((node, idx) => (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={hoveredNode === idx ? 14 : 10}
                  fill="#000000"
                  stroke={node.type === 'intersection' ? '#00FFFF' : '#5E6AD2'}
                  strokeWidth="2"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.2, strokeWidth: 3 }}
                  onMouseEnter={() => setHoveredNode(idx)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="cursor-pointer"
                />
                {hoveredNode === idx && (
                  <motion.foreignObject
                    x={node.x + 20}
                    y={node.y - 30}
                    width="160"
                    height="80"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="pointer-events-none"
                  >
                    <div className="p-2 rounded-2xl bg-[#000000]/90 border border-[#00FFFF]/50 backdrop-blur text-xs text-[#00FFFF]">
                      <div className="font-bold">{node.label}</div>
                      <div>Load: {node.load?.toFixed(1) || 0}%</div>
                      <div>Status: {node.status || 'Active'}</div>
                    </div>
                  </motion.foreignObject>
                )}
              </g>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {decisions.map((dec, idx) => {
              const node = nodes.find((n) => n.id === dec.nodeId);
              if (!node) return null;
              return (
                <motion.text
                  key={`decision-${idx}`}
                  x={node.x}
                  y={node.y - 25}
                  fill="#00FFFF"
                  fontSize="10"
                  textAnchor="middle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                >
                  {dec.action}
                </motion.text>
              );
            })}
          </AnimatePresence>
        </g>
      </svg>

      <div className="absolute bottom-4 left-4 z-20 text-xs text-white/50">
        Zoom: {(scale * 100).toFixed(0)}% | Drag to pan | Scroll to zoom
      </div>
    </div>
  );
}