'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FloatingFoods } from './FloatingFoods';

export function PrinciplesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const principles = [
    {
      emoji: '💚',
      title: 'Dignity First',
      description: 'No shaming, no ranking, no exposure. Humans override all decisions.',
    },
    {
      emoji: '🛡️',
      title: 'Crisis Ready',
      description: 'Works offline. Graceful failures. Built for instability.',
    },
    {
      emoji: '🤝',
      title: 'Community Led',
      description: 'Locally run. Volunteers opt in. Donors support without control.',
    },
    {
      emoji: '♻️',
      title: 'Waste Reduction',
      description: 'Surplus prioritized. Ingredients over cash. Distribution before expiry.',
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

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="principles" className="py-20 px-4 relative overflow-hidden" ref={ref}>
      {/* Cooking-themed floating elements */}
      <FloatingFoods density="medium" theme="cooking" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.h2
          className="text-4xl font-serif font-semibold text-center mb-12 text-[var(--brown)]"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          Core Principles ✨
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                scale: 1.03,
                y: -8,
                transition: { 
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              className="card cursor-pointer"
              style={{
                willChange: 'transform',
              }}
            >
              <div className="flex items-start gap-4">
                <motion.div
                  className="flex-shrink-0 text-5xl"
                  whileHover={{
                    scale: 1.2,
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.5 },
                  }}
                >
                  {principle.emoji}
                </motion.div>
                <div>
                  <h3 className="text-xl font-serif font-semibold mb-2 text-[var(--brown)]">
                    {principle.title}
                  </h3>
                  <p className="text-[var(--text-secondary)]">{principle.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
