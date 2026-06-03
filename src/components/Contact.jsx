'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import DirectContact from '@/components/DirectContact';
import WhyWorkWithMe from '@/components/WhyWorkWithMe';
import Pricing from '@/components/Pricing';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    services: [],
    timeline: '',
    portfolio: '',
    description: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const services = [
    { id: 'setup', label: 'Store Setup', icon: '🛒' },
    { id: 'liquid', label: 'Liquid Dev', icon: '💧' },
    { id: 'seo', label: 'SEO', icon: '🔍' },
    { id: 'design', label: 'Design', icon: '🎨' },
    { id: 'cro', label: 'CRO', icon: '📈' },
    { id: 'speed', label: 'Speed', icon: '⚡' },
  ];

  const timelines = ['ASAP', '2-4 weeks', '1-3 months', '3-6 months', 'Flexible'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleServiceToggle = (serviceId) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((id) => id !== serviceId)
        : [...prev.services, serviceId],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', services: [], timeline: '', portfolio: '', description: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="py-0 px-4 sm:px-6 lg:px-8 bg-brutalist-cream dark:bg-brutalist-dark">
      <div className="max-w-7xl mx-auto py-20">
        {/* Yellow Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="bg-brutalist-yellow text-brutalist-black px-6 py-3 border-4 border-brutalist-black mb-8 text-center font-bold text-lg"
        >
          🚀 I TAKE ON 2-3 PROJECTS PER MONTH
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-6xl lg:text-7xl text-heading mb-4 text-center"
        >
          READY TO
          <br />
          <span className="text-brutalist-lime">LEVEL UP?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center text-lg mb-12 max-w-2xl mx-auto"
        >
          Ready to build something extraordinary? Drop a message below and let's get the conversation started.
        </motion.p>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true, margin: '-100px' }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-8"
          >
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-3 uppercase">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Jane Smith"
                  className="w-full px-4 py-3 border-4 border-brutalist-black dark:border-brutalist-white bg-brutalist-white dark:bg-brutalist-dark focus:outline-none focus:border-brutalist-lime transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 uppercase">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 border-4 border-brutalist-black dark:border-brutalist-white bg-brutalist-white dark:bg-brutalist-dark focus:outline-none focus:border-brutalist-lime transition-colors"
                />
              </div>
            </div>

            {/* Services */}
            <div>
              <label className="block text-sm font-bold mb-4 uppercase">What do you need? *</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {services.map((service) => (
                  <motion.button
                    key={service.id}
                    type="button"
                    onClick={() => handleServiceToggle(service.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 border-4 font-bold text-center transition-all ${
                      formData.services.includes(service.id)
                        ? 'bg-brutalist-lime text-brutalist-black border-brutalist-black'
                        : 'bg-brutalist-white dark:bg-brutalist-dark border-brutalist-black dark:border-brutalist-white text-brutalist-black dark:text-brutalist-white hover:bg-brutalist-lime hover:text-brutalist-black'
                    }`}
                  >
                    <div className="text-2xl mb-2">{service.icon}</div>
                    <div className="text-xs">{service.label}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <label className="block text-sm font-bold mb-4 uppercase">Timeline *</label>
              <div className="flex flex-wrap gap-3">
                {timelines.map((timeline) => (
                  <motion.button
                    key={timeline}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, timeline }))}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 border-3 font-bold text-sm transition-all ${
                      formData.timeline === timeline
                        ? 'bg-brutalist-lime text-brutalist-black border-brutalist-black'
                        : 'bg-brutalist-white dark:bg-brutalist-dark border-brutalist-black dark:border-brutalist-white text-brutalist-black dark:text-brutalist-white hover:bg-brutalist-lime hover:text-brutalist-black'
                    }`}
                  >
                    {timeline}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Portfolio */}
            <div>
              <label className="block text-sm font-bold mb-3 uppercase">Website or Portfolio (Optional)</label>
              <input
                type="url"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                placeholder="https://yoursite.com"
                className="w-full px-4 py-3 border-4 border-brutalist-black dark:border-brutalist-white bg-brutalist-white dark:bg-brutalist-dark focus:outline-none focus:border-brutalist-lime transition-colors"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold mb-3 uppercase">Project Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="What are you building? What's the problem you're solving? Any existing tech stack or constraints?"
                rows="8"
                className="w-full px-4 py-3 border-4 border-brutalist-black dark:border-brutalist-white bg-brutalist-white dark:bg-brutalist-dark focus:outline-none focus:border-brutalist-lime transition-colors resize-none"
              ></textarea>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-brutalist-yellow text-brutalist-black font-bold border-4 border-brutalist-black hover:shadow-brutal-lg transition-all flex items-center gap-2"
              >
                ✈️ SEND MY BRIEF
              </motion.button>
            
            </div>

            <p className="text-xs text-center text-gray-600 dark:text-gray-400 pt-4">
              No spam, no cold pitches. Responses within 24h business days - Fri.
            </p>
          </motion.form>

          {/* Right Column - Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-6"
          >
            <DirectContact />
            <WhyWorkWithMe />
            <Pricing />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

