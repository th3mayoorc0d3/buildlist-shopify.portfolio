'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  const services = [
    { icon: '🛒', label: 'Store Setup' },
    { icon: '💧', label: 'Liquid Dev' },
    { icon: '🔍', label: 'SEO' },
    { icon: '🎨', label: 'Product Design' },
    { icon: '🎭', label: 'Customization' },
    { icon: '⚡', label: 'Speed Opt' },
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.h1
              variants={itemVariants}
              className="text-7xl lg:text-8xl text-display leading-tight mb-6"
            >
              SHOPIFY
              <br />
              <span className="text-brutalist-lime">DEVELOPER</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl leading-relaxed mb-8 max-w-lg text-gray-700 dark:text-gray-300"
            >
              I build high-converting Shopify stores with custom Liquid development, CRO optimization, and premium storefront experiences.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 mb-8"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary inline-block text-center"
              >
                View Projects
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="btn-accent inline-block text-center"
              >
                Hire Me
              </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-4 text-3xl">
              <a href="#" className="hover:scale-125 transition-transform">
                🔗
              </a>
              <a href="#" className="hover:scale-125 transition-transform">
                💼
              </a>
              <a href="#" className="hover:scale-125 transition-transform">
                ✉️
              </a>
            </motion.div>
          </motion.div>

          {/* Right Floating Cards */}
          <motion.div
            className="relative hidden lg:flex items-center justify-center h-96"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {services.map((service, index) => {
              const angle = (index / services.length) * 360;
              const radius = 120;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <motion.div
                  key={service.label}
                  className="absolute card-brutal card-hover w-28 h-28 flex flex-col items-center justify-center text-center"
                  animate={{
                    x: x,
                    y: y,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 50,
                    damping: 15,
                    delay: index * 0.1,
                  }}
                >
                  <div className="text-4xl mb-2">{service.icon}</div>
                  <p className="text-xs font-bold">{service.label}</p>
                </motion.div>
              );
            })}

            {/* Center Circle */}
            <div className="w-20 h-20 border-4 border-brutalist-lime rounded-full flex items-center justify-center bg-brutalist-lime text-brutalist-black font-bold text-2xl z-10">
              🛍️
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
