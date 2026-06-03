'use client';

import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      company: 'Fashion Boutique Inc.',
      text: 'Working with this developer was a game-changer. The custom Liquid implementation increased our conversion rate by 45% in just 3 months.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      company: 'Pet Supply Co.',
      text: 'Exceptional attention to detail and deep Shopify expertise. Delivered a mobile-first store that exceeded all our expectations.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Emily Watson',
      company: 'Beauty Collective',
      text: 'Not just a developer, but a true partner in growing our business. Highly recommended for any Shopify project.',
      rating: 5,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-brutalist-white dark:bg-brutalist-dark border-t-6 border-b-6 border-brutalist-black dark:border-brutalist-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl lg:text-7xl text-heading mb-4">TESTIMONIALS</h2>
          <div className="h-1 w-32 bg-brutalist-lime"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="card-brutal card-hover"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-2xl">
                    ⭐
                  </span>
                ))}
              </div>

              <p className="text-lg leading-relaxed mb-6 italic border-l-4 border-brutalist-lime pl-4">
                "{testimonial.text}"
              </p>

              <div>
                <p className="font-bold text-lg">{testimonial.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
