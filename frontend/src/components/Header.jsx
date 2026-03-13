import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ title = 'swarm-traffic-collective', navigationLinks = [] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-black/60 backdrop-blur-md border-b border-cyan-400/20"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-white font-['JetBrains_Mono']"
          >
            {title}
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.route}
                to={link.route}
                className={({ isActive }) =>
                  `relative text-white font-['JetBrains_Mono'] text-sm uppercase tracking-wider transition-all duration-300 hover:text-cyan-400 ${
                    isActive ? 'text-cyan-400' : ''
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="underline"
                        className="absolute left-0 right-0 -bottom-1 h-0.5 bg-cyan-400"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-cyan-400 transition-colors active:scale-95"
            aria-label="Toggle menu"
          >
            <Icon name={isOpen ? 'X' : 'Menu'} size={28} />
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-4 py-6">
                {navigationLinks.map((link) => (
                  <NavLink
                    key={link.route}
                    to={link.route}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-white font-['JetBrains_Mono'] text-base uppercase tracking-wider transition-colors hover:text-cyan-400 ${
                        isActive ? 'text-cyan-400' : ''
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}