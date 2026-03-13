import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function EmergencyVehicleAlert({ isActive, vehicleId, route }) {
  const variants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
    exit: { opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.4 } }
  };

  const pulseVariants = {
    pulse: { scale: [1, 1.15, 1], opacity: [1, 0.7, 1], transition: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } }
  };

  const trailVariants = {
    trail: { x: ['-100%', '100%'], transition: { duration: 2, repeat: Infinity, ease: 'linear' } }
  };

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div variants={variants} initial="hidden" animate="visible" exit="exit" className="fixed inset-x-0 top-6 z-50 flex justify-center font-['JetBrains_Mono']">
          <div className="relative w-full max-w-4xl mx-auto px-4">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00FFFF]/20 via-[#5E6AD2]/20 to-[#00FFFF]/20 rounded-2xl blur-xl" />
            <div className="relative bg-black/80 backdrop-blur-md border border-[#00FFFF]/60 rounded-2xl shadow-[0_0_24px_#00FFFF] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <motion.div variants={pulseVariants} animate="pulse" className="w-12 h-12 flex items-center justify-center rounded-full bg-[#00FFFF]/10 border border-[#00FFFF]">
                    <Icon name="AlertTriangle" className="w-6 h-6 text-[#00FFFF]" />
                  </motion.div>
                  <div>
                    <div className="text-white text-lg font-semibold tracking-wide">EMERGENCY VEHICLE ACTIVE</div>
                    <div className="text-[#00FFFF] text-sm mt-1">ID: {vehicleId} | Route: {route}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 rounded-full bg-[#00FFFF]/10 border border-[#00FFFF] text-[#00FFFF] text-xs uppercase tracking-widest">Green Wave</div>
                  <div className="px-3 py-1 rounded-full bg-[#5E6AD2]/10 border border-[#5E6AD2] text-[#5E6AD2] text-xs uppercase tracking-widest">Preemption</div>
                </div>
              </div>
              <div className="mt-4 h-2 rounded-full bg-black/60 overflow-hidden">
                <motion.div variants={trailVariants} animate="trail" className="h-full w-1/3 bg-gradient-to-r from-[#00FFFF] to-[#5E6AD2] shadow-[0_0_8px_#00FFFF]" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}