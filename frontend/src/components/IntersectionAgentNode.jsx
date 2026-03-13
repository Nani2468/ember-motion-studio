import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function IntersectionAgentNode({ id, trafficDensity, signalState, isActive, queueLength, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  const densityColor = {
    low: 'bg-cyan-500/20 border-cyan-400 text-cyan-300',
    medium: 'bg-yellow-500/20 border-yellow-400 text-yellow-300',
    high: 'bg-red-500/20 border-red-400 text-red-300',
  }[trafficDensity] || 'bg-gray-500/20 border-gray-400 text-gray-300';

  const signalPulse = {
    green: 'shadow-[0_0_12px_2px_#00ff00]',
    yellow: 'shadow-[0_0_12px_2px_#ffff00]',
    red: 'shadow-[0_0_12px_2px_#ff0040]',
  }[signalState] || '';

  const signalIcon = {
    green: 'Circle',
    yellow: 'Minus',
    red: 'X',
  }[signalState] || 'HelpCircle';

  return (
    <motion.div
      className={`relative w-24 h-24 rounded-2xl border-2 cursor-pointer transition-all duration-300 font-['JetBrains_Mono'] ${densityColor} ${isActive ? signalPulse : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={isActive ? { opacity: [0.9, 1, 0.9] } : { opacity: 1 }}
      transition={{ repeat: isActive ? Infinity : 0, duration: 1.2 }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
        <div className="text-xs font-semibold uppercase tracking-wider">{id}</div>
        <div className="flex items-center gap-2">
          <Icon name={signalIcon} className="w-4 h-4" />
          <span className="text-xs">{queueLength}</span>
        </div>
      </div>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute -top-20 left-1/2 -translate-x-1/2 bg-black border border-cyan-400 rounded-2xl p-3 shadow-[0_0_16px_0_#00ffff] z-10 w-48"
          >
            <div className="text-cyan-300 text-xs space-y-1">
              <div className="flex justify-between"><span>ID:</span><span>{id}</span></div>
              <div className="flex justify-between"><span>Density:</span><span className="uppercase">{trafficDensity}</span></div>
              <div className="flex justify-between"><span>Signal:</span><span className="uppercase">{signalState}</span></div>
              <div className="flex justify-between"><span>Queue:</span><span>{queueLength}</span></div>
              <div className="flex justify-between"><span>Status:</span><span>{isActive ? 'Active' : 'Idle'}</span></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}