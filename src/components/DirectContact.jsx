'use client';

import { motion } from 'framer-motion';

export default function DirectContact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
      className="card-brutal p-8"
    >
      <p className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-6 uppercase">
        Prefer to reach out directly?
      </p>

      <div className="space-y-3">
        <motion.a
          href="mailto:eugene.tuscano@gmail.com"
          whileHover={{ scale: 1.02, y: -2 }}
          className="block w-full px-6 py-4 bg-brutalist-yellow text-brutalist-black font-bold border-4 border-brutalist-black hover:shadow-brutal transition-all text-center"
        >
          ✉️ EMAIL ME
        </motion.a>

        <motion.a
          href="https://calendly.com/eugenetuscano/30min"
          whileHover={{ scale: 1.02, y: -2 }}
          className="block w-full px-6 py-4 bg-brutalist-black text-brutalist-white font-bold border-4 border-brutalist-black hover:shadow-brutal transition-all text-center"
        >
          BOOK A CALL →
        </motion.a>
      </div>
    </motion.div>
  );
}
