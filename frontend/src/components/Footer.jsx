import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer({ footerLinks = [], copyright = '© 2024 Swarm Traffic Collective. All rights reserved.' }) {
  const defaultLinks = [
    { label: 'Home', route: '/' },
    { label: 'Analytics', route: '/analytics' },
    { label: 'Swarm Intelligence', route: '/swarm' }
  ];
  const links = footerLinks.length > 0 ? footerLinks : defaultLinks;

  const socialIcons = ['Cpu', 'Network', 'Zap'];

  return (
    <footer className="bg-[#000000] text-white font-['JetBrains_Mono']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Link to="/" className="text-2xl font-bold tracking-tight text-[#00FFFF] hover:text-white transition-colors duration-300">
              Swarm Traffic Collective
            </Link>
            <p className="text-gray-400 max-w-xs">
              Real-time cyberpunk simulation platform for swarm intelligence-based traffic management.
            </p>
            <div className="flex items-center gap-4">
              {socialIcons.map((name, i) => (
                <motion.button
                  key={name}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-2xl border border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-black transition-all duration-300 flex items-center justify-center"
                >
                  <Icon name={name} className="w-5 h-5" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-[#00FFFF]">Navigation</h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.route}>
                  <Link
                    to={link.route}
                    className="text-gray-400 hover:text-[#00FFFF] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-[#00FFFF]">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:contact@swarmtraffic.io" className="text-gray-400 hover:text-[#00FFFF] transition-colors duration-300">
                  contact@swarmtraffic.io
                </a>
              </li>
              <li>
                <a href="tel:+10000000000" className="text-gray-400 hover:text-[#00FFFF] transition-colors duration-300">
                  +1 (000) 000-0000
                </a>
              </li>
              <li className="text-gray-400">
                Neo-Tokyo, Sector 7
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">{copyright}</p>
            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <span className="text-[#00FFFF]">●</span>
              <span>Live Swarm Nodes: 2,048</span>
              <span className="text-[#00FFFF]">●</span>
              <span>Latency: 12ms</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}