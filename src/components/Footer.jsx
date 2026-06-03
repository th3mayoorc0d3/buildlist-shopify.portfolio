'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brutalist-black dark:bg-brutalist-white text-brutalist-white dark:text-brutalist-black border-t-6 border-brutalist-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-3xl font-bold border-4 border-brutalist-lime text-brutalist-lime px-4 py-2 inline-block mb-4">
              SD
            </div>
            <p className="text-sm leading-relaxed">
              Professional Shopify developer building high-converting stores.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-lg mb-4 border-b-2 border-brutalist-lime pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-brutalist-lime transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brutalist-lime transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-brutalist-lime transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brutalist-lime transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-lg mb-4 border-b-2 border-brutalist-lime pb-2">
              Connect
            </h4>
            <div className="flex gap-4 text-2xl">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="hover:text-brutalist-lime transition-colors"
              >
                🔗
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="hover:text-brutalist-lime transition-colors"
              >
                💼
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="hover:text-brutalist-lime transition-colors"
              >
                ✉️
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <div className="border-t-4 border-brutalist-lime pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">
              © {currentYear} Shopify Developer. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-brutalist-lime transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-brutalist-lime transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
