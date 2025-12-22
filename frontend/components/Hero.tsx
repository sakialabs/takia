'use client';

import { motion } from 'framer-motion';
import { FloatingFoods } from './FloatingFoods';
import { RetroButton } from './RetroButton';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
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

  const buttonVariants = {
    rest: { scale: 1, y: 0 },
    hover: {
      scale: 1.03,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 17,
      },
    },
    tap: {
      scale: 0.97,
      y: 2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 17,
      },
    },
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Global floating foods */}
      <FloatingFoods density="heavy" theme="global" />

      <motion.div
        className="container mx-auto max-w-4xl relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center space-y-6">
          <motion.div variants={itemVariants} className="inline-block relative">
            <motion.h1
              className="text-5xl md:text-7xl font-serif font-bold text-[var(--brown)] leading-tight relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="inline-block"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(201, 122, 68, 0.3)',
                    '0 0 30px rgba(201, 122, 68, 0.5)',
                    '0 0 20px rgba(201, 122, 68, 0.3)',
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                Food. Dignity. Zero Waste.
              </motion.span>
            </motion.h1>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-2xl mx-auto"
          >
            Community-led kitchen movement that fights food insecurity and food waste
            through coordination, care, and technology that respects people first.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <RetroButton href="/get-involved" variant="primary" className="text-lg">
              Get Involved 🥣
            </RetroButton>
            <RetroButton href="/manifesto" variant="secondary" className="text-lg">
              Learn More 📖
            </RetroButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
