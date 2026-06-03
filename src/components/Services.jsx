'use client';

import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    {
      id: 1,
      icon: '🛒',
      title: 'Store Setup',
      description: 'Complete Shopify store configuration and initial setup with best practices.',
    },
    {
      id: 2,
      icon: '💧',
      title: 'Liquid Development',
      description: 'Custom Liquid code for unique functionality and advanced store features.',
    },
    {
      id: 3,
      icon: '📦',
      title: 'Product Import',
      description: 'Efficient product data import and organization with CSV/API integration.',
    },
    {
      id: 4,
      icon: '🔍',
      title: 'SEO Optimization',
      description: 'Technical SEO setup for improved search visibility and rankings.',
    },
    {
      id: 5,
      icon: '🎨',
      title: 'Landing Pages',
      description: 'High-converting landing page design and deployment for campaigns.',
    },
    {
      id: 6,
      icon: '⚡',
      title: 'Speed Optimization',
      description: 'Performance tuning and optimization for faster loading times.',
    },
    {
      id: 7,
      icon: '📈',
      title: 'CRO Strategies',
      description: 'Conversion rate optimization through data-driven design decisions.',
    },
    {
      id: 8,
      icon: '🚀',
      title: 'Headless Shopify',
      description: 'Modern headless commerce with Hydrogen, Next.js, and custom frontends.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl lg:text-7xl text-heading mb-4">SERVICES</h2>
          <div className="h-1 w-32 bg-brutalist-lime"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ rotate: -2, y: -8 }}
              className="card-brutal card-hover group cursor-pointer"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 border-b-3 border-brutalist-lime pb-3">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
