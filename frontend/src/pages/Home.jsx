import React, { useState, useEffect, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import CityGridVisualization from '../components/CityGridVisualization';
import ControlPanel from '../components/ControlPanel';
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (opts = { min: 1, max: 100 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 100) + 1,
  float: (opts = { min: 0, max: 1, precision: 0.01 }) => faker.number?.float?.(opts) || Math.random(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
};

const generateMockGrid = () => {
  const intersections = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      intersections.push({
        id: fake.uuid(),
        x: 150 + c * 140,
        y: 150 + r * 120,
        row: r,
        col: c,
        density: fake.float({ min: 0.1, max: 0.95 }),
        signal: fake.int({ min: 0, max: 1 }) ? 'green' : 'red',
        neighbors: [],
      });
    }
  }
  const roads = [];
  intersections.forEach((n, i) => {
    const right = intersections.find(x => x.row === n.row && x.col === n.col + 1);
    const down = intersections.find(x => x.row === n.row + 1 && x.col === n.col);
    if (right) roads.push({ id: fake.uuid(), x1: n.x, y1: n.y, x2: right.x, y2: right.y });
    if (down) roads.push({ id: fake.uuid(), x1: n.x, y1: n.y, x2: down.x, y2: down.y });
  });
  return { intersections, roads };
};

const generateMockVehicles = () =>
  Array.from({ length: fake.int({ min: 12, max: 24 }) }, () => ({
    id: fake.uuid(),
    x: fake.int({ min: 100, max: 1100 }),
    y: fake.int({ min: 100, max: 700 }),
    type: fake.int({ min: 0, max: 8 }) === 0 ? 'emergency' : 'car',
  }));

const Footer = lazy(() => import('../components/Footer'));

export default function Home() {
  const [grid] = useState(() => generateMockGrid());
  const [vehicles, setVehicles] = useState(() => generateMockVehicles());
  const [status, setStatus] = useState('paused');
  const [density, setDensity] = useState(5);
  const [mode, setMode] = useState('swarm');
  const [speed, setSpeed] = useState(1.0);

  useEffect(() => {
    if (status !== 'running') return;
    const id = setInterval(() => setVehicles(generateMockVehicles()), 1500 / speed);
    return () => clearInterval(id);
  }, [status, speed]);

  const handleCommand = (cmd, val) => {
    if (cmd === 'start') setStatus('running');
    if (cmd === 'pause') setStatus('paused');
    if (cmd === 'stop') { setStatus('stopped'); setVehicles([]); }
    if (cmd === 'density') setDensity(val);
    if (cmd === 'mode') setMode(val);
    if (cmd === 'speed') setSpeed(val);
    if (cmd === 'emergency') setVehicles(v => [...v, ...generateMockVehicles().filter(x => x.type === 'emergency')]);
  };

  const navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Analytics', route: '/analytics' },
    { label: 'Swarm Intelligence', route: '/swarm' },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-white font-['JetBrains_Mono']">
      <Header navigationLinks={navLinks} />
      <main className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)]">
          <div className="lg:col-span-3">
            <CityGridVisualization
              intersections={grid.intersections}
              roads={grid.roads}
              vehicles={vehicles}
              onIntersectionClick={(n) => alert(`Intersection ${n.id}\nDensity: ${(n.density * 100).toFixed(0)}%`)}
            />
          </div>
          <div className="lg:col-span-1">
            <ControlPanel
              onCommand={handleCommand}
              simulationStatus={status}
              density={density}
              mode={mode}
              speed={speed}
            />
          </div>
        </div>
      </main>
      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </div>
  );
}