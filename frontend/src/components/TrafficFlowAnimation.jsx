import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function TrafficFlowAnimation({ vehicles = [], roads = [] }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const vehiclesRef = useRef(vehicles);

  useEffect(() => {
    vehiclesRef.current = vehicles;
  }, [vehicles]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const drawRoad = (road) => {
      ctx.strokeStyle = '#00FFFF30';
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(road.start.x, road.start.y);
      ctx.lineTo(road.end.x, road.end.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#00FFFF';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(road.start.x, road.start.y);
      ctx.lineTo(road.end.x, road.end.y);
      ctx.stroke();
    };

    const drawVehicle = (vehicle) => {
      const size = vehicle.type === 'emergency' ? 12 : 8;
      const color = vehicle.type === 'emergency' ? '#FF00FF' : '#00FFFF';
      const glow = vehicle.type === 'emergency' ? '#FF00FF' : '#00FFFF';

      ctx.shadowColor = glow;
      ctx.shadowBlur = 20;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(vehicle.x, vehicle.y, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      if (vehicle.type === 'emergency') {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(vehicle.x - size, vehicle.y);
        ctx.lineTo(vehicle.x + size, vehicle.y);
        ctx.moveTo(vehicle.x, vehicle.y - size);
        ctx.lineTo(vehicle.x, vehicle.y + size);
        ctx.stroke();
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      roads.forEach(drawRoad);
      vehiclesRef.current.forEach(drawVehicle);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      const newRect = canvas.getBoundingClientRect();
      canvas.width = newRect.width * dpr;
      canvas.height = newRect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [roads]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative w-full h-full bg-[#000000] font-['JetBrains_Mono'] rounded-2xl overflow-hidden shadow-[0_0_40px_0_#00FFFF40]"
    >
      <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
      <div className="absolute top-4 left-4 flex items-center gap-2 text-white text-xs">
        <Icon name="Circle" className="w-2 h-2 text-[#00FFFF]" />
        <span>LIVE FLOW</span>
      </div>
      <div className="absolute bottom-4 right-4 flex items-center gap-4 text-white text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00FFFF] shadow-[0_0_8px_#00FFFF]" />
          <span>Standard</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#FF00FF] shadow-[0_0_8px_#FF00FF]" />
          <span>Emergency</span>
        </div>
      </div>
    </motion.div>
  );
}