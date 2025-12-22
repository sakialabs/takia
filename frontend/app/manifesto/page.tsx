'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function ManifestoPage() {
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
                📜
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-[var(--brown)] mb-6">
                Takia Manifesto
              </h1>
              <p className="text-xl text-[var(--text-secondary)]">
                What we believe. Why we exist. What makes us different.
              </p>
            </div>

            {/* Content */}
            <div className="card space-y-8">
              <section>
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-4">
                  What We Believe
                </h2>
                <div className="space-y-3 text-[var(--text-secondary)] leading-relaxed">
                  <p>Food is not charity.</p>
                  <p>Food is dignity.</p>
                  <p>Food is culture.</p>
                  <p>Food is survival.</p>
                  <p className="pt-4 text-[var(--text-primary)] font-medium">
                    People go hungry while good food is thrown away. That is not normal. That is not acceptable. That is not inevitable.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-4">
                  What Takia Is
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                  Takia is a global, community-led movement designed to fight two painful contradictions:
                </p>
                <ul className="space-y-2 text-[var(--text-secondary)] ml-6">
                  <li className="flex items-start gap-2">
                    <span>🍲</span>
                    <span>People going hungry</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>♻️</span>
                    <span>Good food being thrown away</span>
                  </li>
                </ul>
                <p className="text-[var(--text-secondary)] leading-relaxed mt-4">
                  We turn surplus into nourishment through community kitchens that are safe, dignified, and resilient. Even in crisis and war zones.
                </p>
                <p className="text-[var(--accent-primary)] font-medium mt-4">
                  Technology supports Takia, but people lead it.
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-4">
                  Why We Exist
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                  Food insecurity is not a failure of individuals. It is a failure of systems.
                </p>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                  Communities already know how to care for each other. What they lack is coordination, protection, and support that respects dignity.
                </p>
                <div className="bg-[var(--bg-secondary)] p-6 rounded-lg mt-6">
                  <h3 className="font-semibold text-[var(--text-primary)] mb-3">Takia exists to:</h3>
                  <ul className="space-y-2 text-[var(--text-secondary)]">
                    <li className="flex items-start gap-2">
                      <span>💚</span>
                      <span>Feed people without shame</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>♻️</span>
                      <span>Stop food waste at the source</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>🌍</span>
                      <span>Preserve cultural food practices</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>🛡️</span>
                      <span>Build infrastructure that survives crisis</span>
                    </li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-4">
                  Core Principles
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[var(--bg-secondary)] p-6 rounded-lg">
                    <h3 className="font-semibold text-[var(--accent-primary)] mb-3 flex items-center gap-2">
                      <span>💚</span> Dignity First
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                      <li>• No shaming</li>
                      <li>• No ranking people by need</li>
                      <li>• No public exposure of recipients</li>
                      <li>• Humans can override all system decisions</li>
                    </ul>
                  </div>

                  <div className="bg-[var(--bg-secondary)] p-6 rounded-lg">
                    <h3 className="font-semibold text-[var(--accent-primary)] mb-3 flex items-center gap-2">
                      <span>🛡️</span> Crisis Ready
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                      <li>• Works with poor connectivity</li>
                      <li>• Graceful failure modes</li>
                      <li>• Offline tolerant workflows</li>
                    </ul>
                  </div>

                  <div className="bg-[var(--bg-secondary)] p-6 rounded-lg">
                    <h3 className="font-semibold text-[var(--accent-primary)] mb-3 flex items-center gap-2">
                      <span>🤝</span> Community Led
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                      <li>• Kitchens are locally run</li>
                      <li>• Volunteers opt in, never forced</li>
                      <li>• Donors support without control</li>
                    </ul>
                  </div>

                  <div className="bg-[var(--bg-secondary)] p-6 rounded-lg">
                    <h3 className="font-semibold text-[var(--accent-primary)] mb-3 flex items-center gap-2">
                      <span>♻️</span> Waste Reduction
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                      <li>• Surplus food is prioritized</li>
                      <li>• Ingredients over cash where possible</li>
                      <li>• Distribution before expiry</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-4">
                  Final Word
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                  <p>Takia is not an app.</p>
                  <p>It is not a startup.</p>
                  <p>It is not a trend.</p>
                  <p className="text-2xl font-serif font-semibold text-[var(--accent-primary)] pt-4">
                    It is infrastructure for care.
                  </p>
                  <div className="pt-6 space-y-2 text-[var(--text-primary)]">
                    <p>If power goes out, Takia should still work.</p>
                    <p>If systems fail, people should still eat.</p>
                    <p>If the world breaks, community should remain.</p>
                  </div>
                </div>
              </section>

              <motion.div
                className="text-center pt-8 border-t border-[var(--border)]"
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-2xl font-serif text-[var(--accent-primary)] italic">
                  People feeding people. One plate at a time. 🍽️💚
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
