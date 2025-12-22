'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function ChumaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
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

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  // Floating food emojis for background
  const floatingFoods = [
    { emoji: '🥘', top: '15%', left: '8%', duration: 7, delay: 0 },
    { emoji: '🍜', top: '70%', right: '10%', duration: 8, delay: 1.5 },
    { emoji: '🥙', top: '40%', left: '5%', duration: 6.5, delay: 0.8 },
    { emoji: '🍛', top: '60%', right: '8%', duration: 7.5, delay: 2 },
  ];

  return (
    <section id="chuma" className="py-20 px-4 bg-[var(--secondary)] relative overflow-hidden" ref={ref}>
      {/* Floating food emojis background */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        {floatingFoods.map((food, index) => (
          <motion.div
            key={index}
            className="absolute text-5xl"
            style={{
              top: food.top,
              left: food.left,
              right: food.right,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: food.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: food.delay,
            }}
          >
            {food.emoji}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              className="inline-block mb-4"
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <span className="text-6xl">🍲</span>
            </motion.div>
            <motion.h2
              className="text-4xl md:text-5xl font-serif font-bold text-[var(--brown)] mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
            >
              Meet Chuma
            </motion.h2>
            <motion.p
              className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="font-semibold text-[var(--brown)]">Chuma means &quot;food&quot;</span> in Sudanese slang.
              <br />
              Chuma is the quiet intelligence in the kitchen.
            </motion.p>
          </div>

          {/* Key message */}
          <motion.div
            className="text-center mb-12 space-y-2"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-2xl text-[var(--text-primary)]">
              Chuma is not a boss. Chuma is not a judge.
            </p>
            <motion.p
              className="text-4xl font-serif font-bold text-[var(--accent-primary)]"
              animate={{
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              Chuma is support.
            </motion.p>
          </motion.div>

          {/* Three main functions */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.div
              className="card text-center cursor-pointer"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -8,
                transition: { 
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              style={{
                willChange: 'transform',
              }}
            >
              <motion.div
                className="text-5xl mb-4"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                📊
              </motion.div>
              <h3 className="text-xl font-serif font-semibold text-[var(--brown)] mb-3">
                Predict Shortages
              </h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Anticipates demand before scarcity hits. Focused on prevention, not alarm.
              </p>
            </motion.div>

            <motion.div
              className="card text-center cursor-pointer"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -8,
                transition: { 
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              style={{
                willChange: 'transform',
              }}
            >
              <motion.div
                className="text-5xl mb-4"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                🗺️
              </motion.div>
              <h3 className="text-xl font-serif font-semibold text-[var(--brown)] mb-3">
                Smart Routing
              </h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Matches surplus to real needs. Prioritizes proximity and urgency. Reduces waste.
              </p>
            </motion.div>

            <motion.div
              className="card text-center cursor-pointer"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -8,
                transition: { 
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              style={{
                willChange: 'transform',
              }}
            >
              <motion.div
                className="text-5xl mb-4"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                🥗
              </motion.div>
              <h3 className="text-xl font-serif font-semibold text-[var(--brown)] mb-3">
                Nutrition Guidance
              </h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Uses available ingredients. Respects cultural food practices. Never moralizes.
              </p>
            </motion.div>
          </motion.div>

          {/* Ethics section */}
          <motion.div
            className="card max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.8 }}
          >
            <h3 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-6 text-center">
              How Chuma Works
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-[var(--accent-primary)] mb-3 flex items-center gap-2">
                  <span>✓</span> Chuma MUST:
                </h4>
                <ul className="space-y-2 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-lg">💬</span>
                    <span>Explain every recommendation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg">🤝</span>
                    <span>Allow instant human override</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg">🗣️</span>
                    <span>Speak calmly and clearly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg">💚</span>
                    <span>Enhance dignity at all times</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-[var(--error)] mb-3 flex items-center gap-2">
                  <span>✗</span> Chuma MUST NEVER:
                </h4>
                <ul className="space-y-2 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-lg">🚫</span>
                    <span>Shame anyone</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg">🚫</span>
                    <span>Rank people by worthiness</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg">🚫</span>
                    <span>Hide uncertainty</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg">🚫</span>
                    <span>Override human decisions</span>
                  </li>
                </ul>
              </div>
            </div>

            <motion.p
              className="mt-6 text-center text-lg font-medium text-[var(--accent-primary)] italic"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 1 }}
            >
              If Chuma is unsure, it says so.
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
