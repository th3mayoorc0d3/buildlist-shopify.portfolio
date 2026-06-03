'use client';

import { motion } from 'framer-motion';

export default function WhyWorkWithMe() {
  const reasons = [
    'Full-stack dev with production-grade code',
    'Shopify partner — stores that actually convert',
    'Automation saves you 10h+ per week on average',
    'Based in PH, async-friendly across all time zones',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
      className="bg-brutalist-yellow border-4 border-brutalist-black p-8"
    >
      <h3 className="text-2xl font-bold mb-8 text-brutalist-black uppercase">
        Why work with me?
      </h3>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="space-y-4"
      >
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex gap-3 items-start"
          >
            <span className="text-xl font-bold text-brutalist-black flex-shrink-0 mt-0.5">
              ›
            </span>
            <p className="text-sm font-bold text-brutalist-black leading-relaxed">
              {reason}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
