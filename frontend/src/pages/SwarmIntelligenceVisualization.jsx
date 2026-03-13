import React, { useState, useEffect, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import SwarmIntelligenceVisualizationComponent from '../components/SwarmIntelligenceVisualization';
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (opts = { min: 1, max: 100 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 100) + 1,
  float: (opts = { min: 0, max: 1, precision: 0.01 }) => faker.number?.float?.(opts) || Math.random(),
  arrayElement: (arr) => faker.helpers?.arrayElement?.(arr) || arr[0],
  sentence: () => faker.lorem?.sentence?.() || 'Lorem ipsum dolor sit amet.',
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
};

const generateMockCityGrid = () => {
  const intersections = [];
  const roads = [];
  const rows = 8;
  const cols = 8;
  const spacing = 80;
  const offsetX = 100;
  const offsetY = 100;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const id = fake.uuid();
      intersections.push({
        id,
        row: r,
        col: c,
        x: offsetX + c * spacing,
        y: offsetY + r * spacing,
        traffic_density: fake.float({ min: 0.1, max: 0.9 }),
        signal_state: fake.arrayElement(['NS_GREEN', 'EW_GREEN', 'YELLOW']),
        agent_status: fake.arrayElement(['ACTIVE', 'IDLE', 'BUSY']),
        neighbors: [],
        label: `I-${r}-${c}`,
        load: fake.float({ min: 20, max: 90 }),
        status: fake.arrayElement(['Active', 'Syncing', 'Idle']),
      });
    }
  }
  intersections.forEach((node, idx) => {
    const { row, col } = node;
    const neighbors = [];
    if (row > 0) neighbors.push(intersections.find(n => n.row === row - 1 && n.col === col)?.id);
    if (row < rows - 1) neighbors.push(intersections.find(n => n.row === row + 1 && n.col === col)?.id);
    if (col > 0) neighbors.push(intersections.find(n => n.row === row && n.col === col - 1)?.id);
    if (col < cols - 1) neighbors.push(intersections.find(n => n.row === row && n.col === col + 1)?.id);
    node.neighbors = neighbors.filter(Boolean);
    node.neighbors.forEach(nid => {
      roads.push({
        from: node.id,
        to: nid,
        vehicle_count: fake.int({ min: 0, max: 30 }),
      });
    });
  });
  return { intersections, roads };
};

const generateMockCommunication = (intersections) => {
  const edges = [];
  const trails = [];
  const decision_data = [];
  intersections.forEach(node => {
    node.neighbors.forEach(nid => {
      if (Math.random() > 0.6) {
        edges.push({
          source: node.id,
          target: nid,
          last_signal: fake.float({ min: 0.3, max: 1 }),
        });
      }
      if (Math.random() > 0.7) {
        const target = intersections.find(n => n.id === nid);
        if (target) {
          trails.push({
            from: node.id,
            to: nid,
            intensity: fake.float({ min: 0.2, max: 0.8 }),
            path: `M${node.x},${node.y} L${target.x},${target.y}`,
          });
        }
      }
    });
    if (Math.random() > 0.5) {
      decision_data.push({
        intersection: node.id,
        decided_action: fake.arrayElement(['extend_green', 'switch_phase', 'hold']),
        context: [fake.arrayElement(['neighbor_status', 'density', 'timer'])],
        nodeId: node.id,
        action: fake.arrayElement(['extend_green', 'switch_phase', 'hold']),
      });
    }
  });
  return { edges, trails, decision_data };
};

const navigationLinks = [
  { route: '/', label: 'Home' },
  { route: '/analytics', label: 'Analytics' },
  { route: '/swarm', label: 'Swarm Intelligence' },
];

const Footer = lazy(() => import('../components/Footer'));

export default function SwarmIntelligenceVisualization() {
  const [cityGrid, setCityGrid] = useState(() => generateMockCityGrid());
  const [communication, setCommunication] = useState(() => generateMockCommunication(cityGrid.intersections));

  useEffect(() => {
    const interval = setInterval(() => {
      const newGrid = generateMockCityGrid();
      setCityGrid(newGrid);
      setCommunication(generateMockCommunication(newGrid.intersections));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-white font-['JetBrains_Mono']">
      <Header title="swarm-traffic-collective" navigationLinks={navigationLinks} />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-20"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-wider text-[#00FFFF]">
            Swarm Intelligence
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Real-time visualization of agent communication, pheromone diffusion, and decentralized traffic decisions across the city grid.
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative w-full h-[70vh] rounded-2xl overflow-hidden border border-[#00FFFF]/20 bg-[#050506] shadow-[0_0_40px_0_#00FFFF20]"
        >
          <SwarmIntelligenceVisualizationComponent
            communicationGraph={{ nodes: cityGrid.intersections, edges: communication.edges }}
            trails={communication.trails}
            decisionData={communication.decision_data}
          />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="p-6 rounded-2xl bg-[#00FFFF]/10 border border-[#00FFFF]/30 backdrop-blur">
            <div className="flex items-center gap-3 mb-3">
              <Icons.Network className="w-6 h-6 text-[#00FFFF]" />
              <h3 className="text-lg font-semibold text-[#00FFFF]">Agent Network</h3>
            </div>
            <p className="text-sm text-gray-300">
              Intersections negotiate traffic flow via lightweight signals, forming a resilient mesh.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 backdrop-blur">
            <div className="flex items-center gap-3 mb-3">
              <Icons.Zap className="w-6 h-6 text-[#5E6AD2]" />
              <h3 className="text-lg font-semibold text-[#5E6AD2]">Pheromone Trails</h3>
            </div>
            <p className="text-sm text-gray-300">
              Glowing paths indicate signal strength and recency, guiding optimal route decisions.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/20 backdrop-blur">
            <div className="flex items-center gap-3 mb-3">
              <Icons.Cpu className="w-6 h-6 text-white" />
              <h3 className="text-lg font-semibold text-white">Decisions</h3>
            </div>
            <p className="text-sm text-gray-300">
              Each node autonomously decides signal timing based on local density and neighbor state.
            </p>
          </div>
        </motion.section>
      </main>
      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </div>
  );
}