'use client';

import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Fashion Shopify Store',
      description: 'Complete Shopify store redesign with Liquid customization and CRO improvements. 45% conversion increase.',
      tags: ['Liquid', 'Tailwind CSS', 'CRO'],
      image: '👗',
    },
    {
      id: 2,
      title: 'Pet Product Store',
      description: 'Mobile-first e-commerce platform with advanced filtering and custom product recommendations.',
      tags: ['React', 'Shopify API', 'Performance'],
      image: '🐾',
    },
    {
      id: 3,
      title: 'Tactical Gear Store',
      description: 'High-performance store with product variants, inventory management, and wholesale portal.',
      tags: ['Next.js', 'Shopify CLI', 'Hydrogen'],
      image: '⚙️',
    },
    {
      id: 4,
      title: 'Beauty E-commerce',
      description: 'Luxury beauty brand storefront with product customization, gift wrapping, and subscription options.',
      tags: ['Liquid', 'CSS', 'Subscriptions'],
      image: '💄',
    },
    {
      id: 5,
      title: 'Landing Page Campaign',
      description: 'High-converting single product landing page with integrated email capture and analytics.',
      tags: ['Conversion Focused', 'Analytics', 'SEO'],
      image: '🎯',
    },
    {
      id: 6,
      title: 'Shopify Hydrogen Store',
      description: 'Modern headless Shopify store built with Hydrogen and Remix, featuring cutting-edge performance.',
      tags: ['Hydrogen', 'Remix', 'Headless'],
      image: '🚀',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-brutalist-white dark:bg-brutalist-dark border-t-6 border-brutalist-yellow">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl lg:text-7xl text-heading mb-4">PROJECTS</h2>
          <div className="h-1 w-32 bg-brutalist-yellow"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="card-brutal card-hover"
            >
              <motion.div
                className="h-64 bg-gradient-to-br from-brutalist-lime to-brutalist-yellow flex items-center justify-center text-9xl rounded-sm mb-6"
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                {project.image}
              </motion.div>

              <h3 className="text-2xl font-bold mb-3 border-b-4 border-brutalist-lime pb-3">
                {project.title}
              </h3>

              <p className="text-base leading-relaxed mb-6 text-gray-700 dark:text-gray-300">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs font-bold border-2 border-brutalist-black dark:border-brutalist-white bg-brutalist-cream dark:bg-brutalist-dark"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary w-full"
              >
                View Project →
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
