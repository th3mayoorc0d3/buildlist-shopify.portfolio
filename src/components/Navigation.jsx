'use client';

import { useTheme } from '@/lib/theme';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Navigation() {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 border-b-4 border-brutalist-black dark:border-brutalist-white bg-brutalist-cream dark:bg-brutalist-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="border-4 border-brutalist-black dark:border-brutalist-white p-2"
          >
            <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ y: -2 }}
                className="font-bold text-sm uppercase tracking-wide border-b-2 border-transparent hover:border-brutalist-lime transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ rotate: 20 }}
              onClick={toggleTheme}
              className="w-12 h-12 border-4 border-brutalist-black dark:border-brutalist-white flex items-center justify-center font-bold text-lg"
            >
              {isDark ? '☀️' : '🌙'}
            </motion.button>

            {/* CTA Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              className="hidden sm:block px-6 py-3 bg-brutalist-lime text-brutalist-black font-bold border-4 border-brutalist-black hover:shadow-brutal transition-all"
            >
              Hire Me
            </motion.a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-12 h-12 border-4 border-brutalist-black dark:border-brutalist-white flex flex-col justify-center items-center gap-1"
            >
              <span className="w-6 h-1 bg-brutalist-black dark:bg-brutalist-white"></span>
              <span className="w-6 h-1 bg-brutalist-black dark:bg-brutalist-white"></span>
              <span className="w-6 h-1 bg-brutalist-black dark:bg-brutalist-white"></span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t-4 border-brutalist-black dark:border-brutalist-white"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 font-bold text-sm uppercase tracking-wide hover:text-brutalist-lime transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
