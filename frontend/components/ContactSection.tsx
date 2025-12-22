'use client';

import { motion } from 'framer-motion';
import { RetroButton } from './RetroButton';

export function ContactSection() {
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

  const itemVariants = {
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

  const contactMethods = [
    {
      emoji: '📧',
      label: 'Email',
      value: 'hello@takia.org',
      href: 'mailto:hello@takia.org',
    },
    {
      emoji: '💬',
      label: 'Community',
      value: 'Join our Discord',
      href: '#',
    },
    {
      emoji: '🔧',
      label: 'GitHub',
      value: 'Contribute on GitHub',
      href: 'https://github.com/sakialabs/takia',
    },
  ];

  // Warm, inviting emojis for contact section
  const floatingEmojis = ['💌', '🤗', '🫶', '💝', '✨', '🌟', '💫', '⭐', '🎉', '🎊'];
  
  const floatingItems = Array.from({ length: 10 }, (_, i) => {
    const emoji = floatingEmojis[i % floatingEmojis.length];
    const positions = [
      { top: '8%', left: '5%' },
      { top: '15%', right: '8%' },
      { top: '25%', left: '12%' },
      { top: '35%', right: '15%' },
      { top: '45%', left: '8%' },
      { top: '55%', right: '10%' },
      { top: '65%', left: '15%' },
      { top: '75%', right: '12%' },
      { top: '85%', left: '10%' },
      { top: '50%', right: '50%' },
    ];

    const position = positions[i % positions.length];
    const duration = 6 + (i % 4) * 0.8;
    const delay = (i % 5) * 0.4;

    return {
      emoji,
      position,
      duration,
      delay,
      id: i,
    };
  });

  return (
    <section
      id="contact"
      className="relative py-24 px-4 overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Floating warm emojis */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingItems.map((item) => (
          <motion.div
            key={item.id}
            className="absolute text-4xl md:text-5xl opacity-15"
            style={{
              ...item.position,
            }}
            animate={{
              y: [-20, -40, -20],
              rotate: [-5, 8, -5],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
          >
            {item.emoji}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="container mx-auto max-w-4xl relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <motion.h2
            className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            Let&apos;s Connect 🤝
          </motion.h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Questions? Ideas? Want to help? We&apos;d love to hear from you. Every conversation starts with care.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-6 text-center transition-all duration-300 hover:shadow-[0_2px_8px_rgba(74,52,40,0.15),0_4px_16px_rgba(74,52,40,0.1)] cursor-pointer"
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
              }}
              whileTap={{
                scale: 0.97,
                y: 2,
                transition: { duration: 0.1 },
              }}
            >
              <motion.div
                className="text-5xl mb-3"
                whileHover={{
                  rotate: [0, -10, 10, -10, 0],
                  scale: 1.1,
                  transition: { duration: 0.5 },
                }}
              >
                {method.emoji}
              </motion.div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-2">
                {method.label}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {method.value}
              </p>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg p-8 text-center"
        >
          <motion.p
            className="text-lg text-[var(--text-primary)] mb-4"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-2xl mr-2">🍲</span>
            <strong>Building something together?</strong>
          </motion.p>
          <p className="text-[var(--text-secondary)] mb-6">
            Whether you&apos;re a kitchen, volunteer, partner, or builder, we&apos;re here to support you. Let&apos;s make care infrastructure that works for everyone.
          </p>
          <motion.div
            className="flex flex-wrap justify-center gap-3"
            variants={containerVariants}
          >
            {['🙋 Volunteer', '🤝 Partner', '🛠️ Build'].map((item, i) => (
              <RetroButton
                key={i}
                href={`/${item.split(' ')[1].toLowerCase()}`}
                variant="primary"
              >
                {item}
              </RetroButton>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
