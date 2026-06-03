'use client';

import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Shopify',
      skills: ['Shopify Theme Dev', 'Liquid', 'Shopify API', 'Shopify CLI', 'Metafields', 'Webhooks'],
    },
    {
      category: 'Frontend',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
    },
    {
      category: 'Design & CRO',
      skills: ['Figma', 'UI Design', 'CRO', 'A/B Testing', 'User Experience', 'Conversion Optimization'],
    },
    {
      category: 'Tools & DevOps',
      skills: ['GitHub', 'Shopify CLI', 'Webpack', 'npm', 'Git', 'SEO'],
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl lg:text-7xl text-heading mb-4">SKILLS</h2>
          <div className="h-1 w-32 bg-brutalist-lime"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: '-100px' }}
              className="card-brutal"
            >
              <h3 className="text-2xl font-bold mb-6 border-b-4 border-brutalist-lime pb-3">
                {category.category}
              </h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    className="px-3 py-2 border-2 border-brutalist-black dark:border-brutalist-white bg-brutalist-lime dark:bg-brutalist-lime text-brutalist-black font-bold text-xs cursor-pointer transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
