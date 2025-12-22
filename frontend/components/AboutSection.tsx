'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FloatingFoods } from './FloatingFoods';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="about" className="py-20 px-4 relative" ref={ref}>
      {/* Light floating foods in background */}
      <FloatingFoods density="light" theme="global" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          className="card"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          whileHover={{ scale: 1.01, transition: { duration: 0.3 } }}
        >
          <motion.h2
            className="text-3xl font-serif font-semibold mb-6 text-[var(--brown)]"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            What is Takia? 🌍
          </motion.h2>

          <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Takia is a global, community-led movement designed to fight two painful contradictions:
              people going hungry while good food is thrown away.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              We turn surplus into nourishment through community kitchens that are safe, dignified,
              and resilient. Even in crisis and war zones.
            </motion.p>

            <motion.p
              className="text-[var(--text-primary)] font-medium"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Technology supports Takia, but people lead it. 🤝
            </motion.p>
          </div>

          <motion.div
            className="mt-8 pt-8 border-t border-[var(--border)]"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <h3 className="text-xl font-serif font-semibold mb-4 text-[var(--brown)]">
              What Makes Us Different ✨
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div variants={listVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
                <h4 className="font-semibold text-[var(--text-primary)] mb-2">Takia is NOT:</h4>
                <motion.ul className="space-y-1 text-[var(--text-secondary)]">
                  <motion.li variants={itemVariants}>🚫 A food delivery startup</motion.li>
                  <motion.li variants={itemVariants}>🚫 A charity brand</motion.li>
                  <motion.li variants={itemVariants}>🚫 A centralized aid system</motion.li>
                  <motion.li variants={itemVariants}>🚫 A data extraction platform</motion.li>
                </motion.ul>
              </motion.div>

              <motion.div variants={listVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
                <h4 className="font-semibold text-[var(--text-primary)] mb-2">Takia IS:</h4>
                <motion.ul className="space-y-1 text-[var(--text-secondary)]">
                  <motion.li variants={itemVariants}>🌍 Decentralized</motion.li>
                  <motion.li variants={itemVariants}>🤝 Community owned</motion.li>
                  <motion.li variants={itemVariants}>🛡️ Crisis ready</motion.li>
                  <motion.li variants={itemVariants}>💚 Culture respecting</motion.li>
                </motion.ul>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
