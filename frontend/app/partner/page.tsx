'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function PartnerPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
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
                🤝
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-[var(--brown)] mb-6">
                Partner with Takia
              </h1>
              <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
                Turn your surplus food into meals. No branding pressure. No publicity stunts. Just food doing what it&apos;s meant to do.
              </p>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Why Partner? 🍞
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                  <p>
                    Every day, good food is discarded while families nearby go without meals. Takia bridges that gap by working with local restaurants, suppliers, and donors to redirect surplus food into safe, community-run kitchens.
                  </p>
                  <p className="text-[var(--accent-primary)] font-medium">
                    This is not charity marketing. This is food doing what it is meant to do.
                  </p>
                </div>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  What Partnering Means
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-[var(--accent-primary)] mb-3 flex items-center gap-2">
                      <span>✓</span> You Get:
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                      <li className="flex items-start gap-2">
                        <span>♻️</span>
                        <span>Your surplus feeds people, not bins</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>🛡️</span>
                        <span>Safe, accountable distribution</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>📋</span>
                        <span>Clear coordination and pickup windows</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>💚</span>
                        <span>Real impact without the noise</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[var(--text-secondary)] mb-3 flex items-center gap-2">
                      <span>✗</span> You Don&apos;t Get:
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                      <li className="flex items-start gap-2">
                        <span>🚫</span>
                        <span>Branding pressure or logo placement</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>🚫</span>
                        <span>Publicity stunts or photo ops</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>🚫</span>
                        <span>Tax receipt complications</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>🚫</span>
                        <span>Control over distribution</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="card bg-[var(--bg-secondary)]">
                <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-4">
                  Who Can Partner? 🌾
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-2xl">🍽️</span>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)]">Restaurants</h3>
                      <p className="text-[var(--text-secondary)]">Daily surplus, prepared meals</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-2xl">🏪</span>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)]">Suppliers</h3>
                      <p className="text-[var(--text-secondary)]">Ingredients, bulk items</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-2xl">🌾</span>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)]">Farms</h3>
                      <p className="text-[var(--text-secondary)]">Fresh produce, grains</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  How It Works ⚙️
                </h2>
                <ol className="space-y-4 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-[var(--accent-primary)]">1.</span>
                    <span>You log surplus food with pickup windows in the system</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-[var(--accent-primary)]">2.</span>
                    <span>Volunteers coordinate pickup at your convenience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-[var(--accent-primary)]">3.</span>
                    <span>Food goes directly to community kitchens</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-[var(--accent-primary)]">4.</span>
                    <span>Meals reach people safely and with dignity</span>
                  </li>
                </ol>
              </div>

              <motion.div
                className="card bg-[var(--bg-secondary)] text-center border border-[var(--border)]"
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="max-w-2xl mx-auto py-4">
                  <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-4">
                    Become a Partner 🤝
                  </h2>
                  <p className="mb-6 text-[var(--text-secondary)]">
                    Turn your surplus into meals. Clear coordination, safe distribution, real impact. No branding pressure, no publicity stunts.
                  </p>
                  <button className="inline-flex items-center gap-2 px-10 py-4 bg-[var(--brown)] text-[var(--bg-primary)] rounded-lg font-semibold text-lg transition-all duration-200 hover:shadow-[0_2px_4px_rgba(74,52,40,0.3),0_4px_8px_rgba(74,52,40,0.2)]">
                    Apply to Partner
                  </button>
                  <p className="text-sm text-[var(--text-disabled)] mt-4">
                    Coming soon: Partner application and onboarding
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
