import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ControlPanel({ onCommand, simulationStatus, density, mode, speed }) {
  const statusColor = {
    stopped: 'text-red-400 border-red-400 shadow-[0_0_8px_#ef4444]',
    running: 'text-green-400 border-green-400 shadow-[0_0_8px_#4ade80]',
    paused: 'text-yellow-400 border-yellow-400 shadow-[0_0_8px_#facc15]'
  }[simulationStatus] || 'text-gray-400 border-gray-400';

  return (
    <motion.div
      initial={{ x: -320 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed left-4 top-24 w-80 bg-[#09090B] border border-[#00FFFF] rounded-2xl p-6 shadow-[0_0_20px_#00FFFF] font-['JetBrains_Mono'] text-white"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold tracking-wider">CONTROL PANEL</h2>
        <div className={`px-3 py-1 text-xs border rounded-full ${statusColor}`}>
          {simulationStatus.toUpperCase()}
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCommand('start')}
            className="flex flex-col items-center justify-center gap-1 bg-green-500/10 border border-green-400 rounded-2xl p-3 hover:bg-green-500/20 hover:shadow-[0_0_12px_#4ade80] transition-all duration-300"
          >
            <Icon name="Play" className="w-5 h-5 text-green-400" />
            <span className="text-xs">START</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCommand('pause')}
            className="flex flex-col items-center justify-center gap-1 bg-yellow-500/10 border border-yellow-400 rounded-2xl p-3 hover:bg-yellow-500/20 hover:shadow-[0_0_12px_#facc15] transition-all duration-300"
          >
            <Icon name="Pause" className="w-5 h-5 text-yellow-400" />
            <span className="text-xs">PAUSE</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCommand('stop')}
            className="flex flex-col items-center justify-center gap-1 bg-red-500/10 border border-red-400 rounded-2xl p-3 hover:bg-red-500/20 hover:shadow-[0_0_12px_#ef4444] transition-all duration-300"
          >
            <Icon name="Square" className="w-5 h-5 text-red-400" />
            <span className="text-xs">STOP</span>
          </motion.button>
        </div>

        <div>
          <label className="block text-sm mb-2">TRAFFIC DENSITY</label>
          <input
            type="range"
            min="1"
            max="10"
            value={density}
            onChange={(e) => onCommand('density', parseInt(e.target.value, 10))}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>LOW</span>
            <span>{density}</span>
            <span>HIGH</span>
          </div>
        </div>

        <div>
          <label className="block text-sm mb-2">SIMULATION SPEED</label>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={speed}
            onChange={(e) => onCommand('speed', parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>0.5x</span>
            <span>{speed.toFixed(1)}x</span>
            <span>3.0x</span>
          </div>
        </div>

        <div>
          <label className="block text-sm mb-3">CONTROL MODE</label>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onCommand('mode', 'fixed')}
              className={`flex-1 py-2 rounded-2xl border transition-all duration-300 ${
                mode === 'fixed'
                  ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400 shadow-[0_0_12px_#00FFFF]'
                  : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500'
              }`}
            >
              FIXED
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onCommand('mode', 'swarm')}
              className={`flex-1 py-2 rounded-2xl border transition-all duration-300 ${
                mode === 'swarm'
                  ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400 shadow-[0_0_12px_#00FFFF]'
                  : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500'
              }`}
            >
              SWARM
            </motion.button>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onCommand('emergency')}
          className="w-full flex items-center justify-center gap-3 bg-red-600/20 border border-red-500 rounded-2xl py-3 hover:bg-red-600/30 hover:shadow-[0_0_16px_#ef4444] transition-all duration-300"
        >
          <Icon name="AlertTriangle" className="w-5 h-5 text-red-400" />
          <span className="font-semibold">SPAWN EMERGENCY VEHICLE</span>
        </motion.button>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          background: #00FFFF;
          border-radius: 50%;
          box-shadow: 0 0 8px #00FFFF;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #00FFFF;
          border-radius: 50%;
          box-shadow: 0 0 8px #00FFFF;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </motion.div>
  );
}