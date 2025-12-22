'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RetroButton } from '@/components/RetroButton';

export default function GetInvolvedPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const cards = [
    {
      emoji: '🙋',
      title: 'Volunteer',
      description: 'Help with food pickup, kitchen support, or coordination. No special skills needed, just show up with respect.',
      href: '/volunteer',
      color: 'var(--accent-primary)',
    },
    {
      emoji: '🤝',
      title: 'Partner',
      description: 'Turn your surplus food into meals. Restaurants, suppliers, and farms welcome. No branding pressure.',
      href: '/partner',
      color: 'var(--accent-secondary)',
    },
    {
      emoji: '🛠️',
      title: 'Build',
      description: 'Help build crisis-ready tools. Developers, designers, testers, and writers needed.',
      href: '/build',
      color: 'var(--brown)',
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6 }}
          >
            {/* Hero */}
            <div className="text-center mb-16">
              <motion.div
                className="text-6xl mb-6"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                💚
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-[var(--brown)] mb-6">
                Get Involved
              </h1>
              <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
                Join the movement. Whether you have time, resources, or skills, there&apos;s a place for you in Takia.
              </p>
            </div>

            {/* Three Ways to Get Involved */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {cards.map((card, index) => (
                <motion.a
                  key={index}
                  href={card.href}
                  className="card text-center cursor-pointer group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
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
                    className="text-6xl mb-4"
                    whileHover={{
                      rotate: [0, -10, 10, -10, 0],
                      scale: 1.1,
                      transition: { duration: 0.5 },
                    }}
                  >
                    {card.emoji}
                  </motion.div>
                  <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-3">
                    {card.title}
                  </h2>
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                    {card.description}
                  </p>
                  <span className="text-[var(--accent-primary)] font-medium group-hover:underline">
                    Learn More →
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Why Get Involved */}
            <motion.div
              className="card bg-[var(--bg-secondary)] mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6 text-center">
                Why Get Involved? 🥣
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <span>💚</span> Make Real Impact
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm">
                    Every action directly feeds people and reduces waste. No middlemen, no bureaucracy. Just people helping people.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <span>🤝</span> Join Community
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm">
                    Connect with people who care. Build relationships that matter. Be part of something bigger than yourself.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <span>🛡️</span> Crisis Ready
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm">
                    Help build infrastructure that works even when everything else fails. Resilience starts with community.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <span>🌍</span> Local & Global
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm">
                    Start in your neighborhood. Connect with a global movement. Local action, worldwide impact.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              className="card text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-4">
                Still Have Questions? 💬
              </h2>
              <p className="text-[var(--text-secondary)] mb-6">
                We&apos;re here to help. Reach out and let&apos;s talk about how you can get involved.
              </p>
              <RetroButton href="/#contact" variant="primary" className="px-8">
                Contact Us
              </RetroButton>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
