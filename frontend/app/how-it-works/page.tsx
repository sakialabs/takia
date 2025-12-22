'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function HowItWorksPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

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
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                ⚙️
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-[var(--brown)] mb-6">
                How It Works
              </h1>
              <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
                The Takia model: community kitchens, food rescue, and dignified distribution.
              </p>
            </div>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <motion.div
                className="card text-center cursor-pointer"
                whileHover={{ scale: 1.05, y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="text-5xl mb-4"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  🏠
                </motion.div>
                <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-3">
                  Community Kitchens
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Run by local cooks and volunteers. Safe spaces, not aid checkpoints. Locally governed and culturally rooted.
                </p>
              </motion.div>

              <motion.div
                className="card text-center cursor-pointer"
                whileHover={{ scale: 1.05, y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="text-5xl mb-4"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  ♻️
                </motion.div>
                <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-3">
                  Food Rescue
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Restaurants and donors redirect surplus food. Waste reduced before it reaches the bin. Expiry urgency drives routing.
                </p>
              </motion.div>

              <motion.div
                className="card text-center cursor-pointer"
                whileHover={{ scale: 1.05, y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="text-5xl mb-4"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  🤝
                </motion.div>
                <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-3">
                  Distribution
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Reliable and dignified. Designed for crisis conditions. Flexible to safety and mobility needs. Privacy by default.
                </p>
              </motion.div>
            </div>

            {/* Distribution Strategy */}
            <motion.div
              className="card mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                Distribution Strategy
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-[var(--accent-primary)] mb-4 flex items-center gap-2">
                    <span>📍</span> Primary Mode: Safe Pickup Hubs
                  </h3>
                  <p className="text-[var(--text-secondary)] mb-4">
                    Most reliable and scalable in crisis. Lower risk for volunteers. Faster response during instability.
                  </p>
                  <div className="bg-[var(--bg-secondary)] p-6 rounded-lg">
                    <h4 className="font-semibold text-[var(--text-primary)] mb-3">Pickup Design:</h4>
                    <ul className="space-y-2 text-[var(--text-secondary)]">
                      <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>Discreet locations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>Appointment windows</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>Tokens or codes instead of names</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>Trusted proxies allowed</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>Feels like community, not aid</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-serif font-semibold text-[var(--accent-primary)] mb-4 flex items-center gap-2">
                    <span>🚗</span> Exception Mode: Dignity-Based Delivery
                  </h3>
                  <p className="text-[var(--text-secondary)] mb-4">
                    Delivery is approved when recipient has mobility limitations, medical needs, is elderly or disabled, single caregiver with young children, or faces active security risk.
                  </p>
                  <div className="bg-[var(--accent-primary)] text-white p-6 rounded-lg">
                    <p className="text-lg font-medium">
                      No proof required. No ranking. No shame.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Kitchen Visibility */}
            <motion.div
              className="card mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                Kitchen Visibility & Safety
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[var(--bg-secondary)] p-6 rounded-lg">
                  <h3 className="font-semibold text-[var(--accent-primary)] mb-3 flex items-center gap-2">
                    <span>🌍</span> Public Layer
                  </h3>
                  <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                    <li>• Neutral kitchen names</li>
                    <li>• Approximate locations only</li>
                    <li>• No identifiable photos</li>
                    <li>• Operating status visible</li>
                  </ul>
                </div>

                <div className="bg-[var(--bg-secondary)] p-6 rounded-lg">
                  <h3 className="font-semibold text-[var(--accent-primary)] mb-3 flex items-center gap-2">
                    <span>🔒</span> Trusted Network Layer
                  </h3>
                  <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                    <li>• Verified coordinators</li>
                    <li>• Partner confirmation</li>
                    <li>• Private audit trails</li>
                    <li>• Emergency shutdown capability</li>
                  </ul>
                </div>
              </div>

              <p className="mt-6 text-[var(--text-secondary)] italic">
                Protects kitchens and recipients. Reduces stigma and targeting. Maintains trust without exposure.
              </p>
            </motion.div>

            {/* Operations Playbook */}
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                Operations Playbook
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <span>🛡️</span> Safety
                  </h3>
                  <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                    <li>• No public recipient lists</li>
                    <li>• No forced photos</li>
                    <li>• Volunteers can pause anytime</li>
                    <li>• Operations stop if safety compromised</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <span>📍</span> Pickup
                  </h3>
                  <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                    <li>• Appointment based</li>
                    <li>• Discreet and calm</li>
                    <li>• Tokens instead of names</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <span>🚗</span> Delivery
                  </h3>
                  <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                    <li>• Approved by need, not convenience</li>
                    <li>• Safety over speed</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <span>📴</span> Failure Mode
                  </h3>
                  <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                    <li>• Paper and offline workflows</li>
                    <li>• Fixed pickup schedules</li>
                    <li>• Sync when possible</li>
                  </ul>
                </div>
              </div>

              <motion.div
                className="mt-8 pt-8 border-t border-[var(--border)] text-center"
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-2xl font-serif text-[var(--accent-primary)] font-semibold">
                  People eat first. Systems catch up later.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
