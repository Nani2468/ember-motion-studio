import React, { useState, useEffect, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import AnalyticsDashboardGrid from '../components/AnalyticsDashboardGrid';
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (opts = { min: 1, max: 100 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 100) + 1,
  float: (opts = { min: 0, max: 1, precision: 0.01 }) => faker.number?.float?.(opts) || Math.random(),
  pick: (arr) => faker.helpers?.arrayElement?.(arr) || arr[0]
};

const generateMockAnalytics = () => ({
  waitTimes: { avg: fake.float({ min: 8, max: 20 }) },
  throughput: {
    current: fake.int({ min: 300, max: 500 }),
    peak: fake.int({ min: 450, max: 600 }),
    average: fake.int({ min: 350, max: 480 })
  },
  efficiency: {
    score: fake.int({ min: 85, max: 98 }),
    efficient: fake.int({ min: 70, max: 85 }),
    neutral: fake.int({ min: 10, max: 25 }),
    inefficient: fake.int({ min: 5, max: 15 })
  },
  comparisonMetrics: {
    fixed: fake.int({ min: 60, max: 75 }),
    swarm: fake.int({ min: 88, max: 96 })
  }
});

const Footer = lazy(() => import('../components/Footer'));

export default function AnalyticsDashboard() {
  const [data, setData] = useState(() => generateMockAnalytics());

  useEffect(() => {
    const id = setInterval(() => setData(generateMockAnalytics()), 3000);
    return () => clearInterval(id);
  }, []);

  const navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Analytics', route: '/analytics' },
    { label: 'Swarm Intelligence', route: '/swarm' }
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-white font-['JetBrains_Mono']">
      <Header navigationLinks={navLinks} />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12 md:mb-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-wider text-[#00FFFF]">Analytics Dashboard</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">Live cyberpunk metrics: wait times, throughput, efficiency, and swarm vs fixed comparison.</p>
        </motion.div>
        <AnalyticsDashboardGrid {...data} />
      </main>
      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </div>
  );
}