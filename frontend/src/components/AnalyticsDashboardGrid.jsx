import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AnalyticsDashboardGrid({ waitTimes, throughput, efficiency, comparisonMetrics }) {
  const waitChartData = [
    { time: '00', avg: waitTimes?.avg || 12 },
    { time: '15', avg: (waitTimes?.avg || 12) * 0.9 },
    { time: '30', avg: (waitTimes?.avg || 12) * 0.85 },
    { time: '45', avg: (waitTimes?.avg || 12) * 0.8 },
    { time: '60', avg: (waitTimes?.avg || 12) * 0.75 },
  ];

  const throughputChartData = [
    { label: 'Current', value: throughput?.current || 340 },
    { label: 'Peak', value: throughput?.peak || 480 },
    { label: 'Avg', value: throughput?.average || 390 },
  ];

  const efficiencyChartData = [
    { name: 'Efficient', value: efficiency?.efficient || 72 },
    { name: 'Neutral', value: efficiency?.neutral || 18 },
    { name: 'Inefficient', value: efficiency?.inefficient || 10 },
  ];

  const COLORS = ['#00FFFF', '#5E6AD2', '#FF007F'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-['JetBrains_Mono']">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="col-span-1 md:col-span-2 lg:col-span-1 bg-[#000000] border border-cyan-400/30 rounded-2xl p-6 shadow-[0_0_20px_0_rgba(0,255,255,0.3)]"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-cyan-400 text-sm uppercase tracking-widest">Avg Wait</h3>
          <Icon name="Clock" className="w-5 h-5 text-cyan-400" />
        </div>
        <div className="text-3xl text-white font-bold mb-2">{waitTimes?.avg || 12}s</div>
        <div className="text-xs text-gray-400">↓ 18% vs last hour</div>
        <div className="mt-4 h-24">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={waitChartData}>
              <XAxis dataKey="time" tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#000000', border: '1px solid #00FFFF', borderRadius: '8px' }}
                labelStyle={{ color: '#00FFFF' }}
                itemStyle={{ color: '#FFFFFF' }}
              />
              <Line type="monotone" dataKey="avg" stroke="#00FFFF" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="col-span-1 md:col-span-2 lg:col-span-1 bg-[#000000] border border-purple-400/30 rounded-2xl p-6 shadow-[0_0_20px_0_rgba(94,106,210,0.3)]"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-purple-400 text-sm uppercase tracking-widest">Throughput</h3>
          <Icon name="Activity" className="w-5 h-5 text-purple-400" />
        </div>
        <div className="text-3xl text-white font-bold mb-2">{throughput?.current || 340}/min</div>
        <div className="text-xs text-gray-400">↑ 12% vs baseline</div>
        <div className="mt-4 h-24">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={throughputChartData}>
              <XAxis dataKey="label" tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#000000', border: '1px solid #5E6AD2', borderRadius: '8px' }}
                labelStyle={{ color: '#5E6AD2' }}
                itemStyle={{ color: '#FFFFFF' }}
              />
              <Bar dataKey="value" fill="#5E6AD2" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="col-span-1 md:col-span-2 lg:col-span-1 bg-[#000000] border border-pink-400/30 rounded-2xl p-6 shadow-[0_0_20px_0_rgba(255,0,127,0.3)]"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-pink-400 text-sm uppercase tracking-widest">Efficiency</h3>
          <Icon name="Zap" className="w-5 h-5 text-pink-400" />
        </div>
        <div className="text-3xl text-white font-bold mb-2">{efficiency?.score || 92}%</div>
        <div className="text-xs text-gray-400">↑ 5% swarm boost</div>
        <div className="mt-4 h-24">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={efficiencyChartData}
                cx="50%"
                cy="50%"
                innerRadius={20}
                outerRadius={40}
                paddingAngle={2}
                dataKey="value"
              >
                {efficiencyChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#000000', border: '1px solid #FF007F', borderRadius: '8px' }}
                labelStyle={{ color: '#FF007F' }}
                itemStyle={{ color: '#FFFFFF' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="col-span-1 md:col-span-2 lg:col-span-1 bg-[#000000] border border-cyan-400/30 rounded-2xl p-6 shadow-[0_0_20px_0_rgba(0,255,255,0.3)]"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-cyan-400 text-sm uppercase tracking-widest">Fixed vs Swarm</h3>
          <Icon name="GitCompare" className="w-5 h-5 text-cyan-400" />
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-xs">Fixed Timing</span>
            <span className="text-white font-semibold">{comparisonMetrics?.fixed || 68}%</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div className="bg-gray-500 h-2 rounded-full" style={{ width: `${comparisonMetrics?.fixed || 68}%` }} />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-xs">Swarm Intel</span>
            <span className="text-cyan-400 font-semibold">{comparisonMetrics?.swarm || 92}%</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div className="bg-cyan-400 h-2 rounded-full shadow-[0_0_8px_#00FFFF]" style={{ width: `${comparisonMetrics?.swarm || 92}%` }} />
          </div>
        </div>
        <div className="mt-4 text-xs text-gray-400">+24% improvement with swarm</div>
      </motion.div>
    </div>
  );
}