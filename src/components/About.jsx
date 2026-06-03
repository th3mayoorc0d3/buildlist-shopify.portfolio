'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-brutalist-white dark:bg-brutalist-dark border-t-6 border-b-6 border-brutalist-black dark:border-brutalist-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Large Image Placeholder */}
            <motion.div
              className="card-brutal h-96 bg-brutalist-lime dark:bg-brutalist-lime flex items-center justify-center"
              whileHover={{ scale: 1.02, rotate: 1 }}
            >
              <div className="text-9xl">💻</div>
            </motion.div>

            {/* Right - Content */}
            <div>
              <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-5xl lg:text-6xl text-heading mb-8"
              >
                About Me
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg leading-relaxed mb-6"
              >
                I'm a freelance Shopify developer with a passion for building high-converting storefronts. With years of experience in Shopify theme customization, Liquid coding, and store optimization, I help e-commerce brands scale their online presence.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg leading-relaxed mb-6"
              >
                My approach combines technical excellence with conversion rate optimization principles. I design mobile-first, performance-optimized storefronts that not only look amazing but drive real business results.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                <span className="px-4 py-2 border-3 border-brutalist-lime text-brutalist-lime font-bold">
                  Shopify Expert
                </span>
                <span className="px-4 py-2 border-3 border-brutalist-lime text-brutalist-lime font-bold">
                  CRO Specialist
                </span>
                <span className="px-4 py-2 border-3 border-brutalist-lime text-brutalist-lime font-bold">
                  Performance Focused
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
