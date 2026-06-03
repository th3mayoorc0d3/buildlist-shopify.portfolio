'use client';

import { motion } from 'framer-motion';

export default function Pricing() {
  const prices = [
    { service: 'Shopify Dev', price: '$450+' },
    { service: 'Automation', price: '$400+' },
    { service: 'Course Creation', price: 'Starts at $500' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
      className="card-brutal p-8"
    >
      <p className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-8 uppercase">
        Minimum Project Budgets
      </p>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="space-y-4"
      >
        {prices.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex justify-between items-center py-3 border-b-2 border-gray-300 dark:border-gray-600 last:border-b-0"
          >
            <p className="font-bold text-sm">{item.service}</p>
            <p className="font-bold text-lg text-brutalist-lime">{item.price}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
