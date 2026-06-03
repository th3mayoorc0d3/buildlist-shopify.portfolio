'use client';

import { motion } from 'framer-motion';

export default function SkillsBanner() {
  const skills = [
    'Shopify',
    'Liquid',
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Git',
    'GitHub',
    'SEO',
    'CRO',
    'Performance Optimization',
    'API Integration',
    'Webhooks',
    'Figma',
    'UI Design',
    'Mobile First',
    'Responsive Design',
    'Web Accessibility',
  ];

  // Duplicate skills for infinite scroll effect
  const duplicatedSkills = [...skills, ...skills];

  return (
    <section className="py-0 bg-brutalist-yellow dark:bg-brutalist-yellow">
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-8 px-4 py-6 whitespace-nowrap"
          animate={{ x: [0, -2000] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {duplicatedSkills.map((skill, index) => (
            <span
              key={index}
              className="inline-block font-bold text-lg text-brutalist-black flex-shrink-0"
            >
              ★ {skill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
