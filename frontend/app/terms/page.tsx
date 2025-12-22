'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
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
                Terms of Service
              </h1>
              <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
                Clear, human terms. No legal tricks. Built on dignity and respect.
              </p>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Our Promise 🥣
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                  <p>
                    Takia is infrastructure for care. These terms reflect that mission. We will never use legal language to trap you, extract value, or harm people.
                  </p>
                  <p className="text-[var(--accent-primary)] font-medium">
                    If these terms ever conflict with dignity, dignity wins.
                  </p>
                </div>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  What Takia Is
                </h2>
                <ul className="space-y-3 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span>🥣</span>
                    <span><strong>Community owned:</strong> This platform belongs to the people who use it, not investors or shareholders.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🛡️</span>
                    <span><strong>Crisis ready:</strong> Built to work even when systems fail. Offline first, resilient by design.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>💚</span>
                    <span><strong>Dignity first:</strong> No feature that harms people will ever ship. Human override on everything.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>📖</span>
                    <span><strong>Open source:</strong> Code is public. Decisions are transparent. Community can fork if we fail.</span>
                  </li>
                </ul>
              </div>

              <div className="card bg-[var(--bg-secondary)]">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Your Rights
                </h2>
                <ul className="space-y-3 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span>You can leave anytime. No penalties, no guilt.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span>You can pause your involvement. Life happens.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span>You can delete your data. We will comply within 30 days.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span>You can export your data. It&apos;s yours, not ours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span>You can question any decision. Humans override systems.</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  What We Don&apos;t Do
                </h2>
                <ul className="space-y-3 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>No data extraction:</strong> We don&apos;t sell your data. Ever. To anyone.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>No surveillance:</strong> We don&apos;t track you across the web or build profiles.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>No ranking:</strong> We don&apos;t score people by worthiness or need.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>No exposure:</strong> Recipients stay anonymous. Always.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>No lock-in:</strong> You can export everything and leave.</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Responsibilities
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)]">
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2">Volunteers & Partners:</h3>
                    <ul className="space-y-2 ml-6">
                      <li>• Treat everyone with respect and dignity</li>
                      <li>• Follow safety protocols</li>
                      <li>• Protect recipient privacy</li>
                      <li>• Report issues honestly</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2">Coordinators:</h3>
                    <ul className="space-y-2 ml-6">
                      <li>• Verify kitchen safety and legitimacy</li>
                      <li>• Ensure fair distribution</li>
                      <li>• Maintain transparency</li>
                      <li>• Support volunteers</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="card bg-[var(--bg-secondary)]">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Liability & Disclaimers
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)] text-sm">
                  <p>
                    Takia is provided &quot;as is&quot; for community use. We work hard to keep it safe and reliable, but we can&apos;t guarantee perfection, especially in crisis zones.
                  </p>
                  <p>
                    Food safety is the responsibility of kitchens and volunteers. We provide coordination tools, not food safety certification.
                  </p>
                  <p>
                    In crisis zones, use your judgment. If something feels unsafe, don&apos;t do it. Human safety always comes first.
                  </p>
                </div>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Changes to Terms
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)]">
                  <p>
                    We may update these terms as Takia grows. We will notify you of major changes and give you time to review.
                  </p>
                  <p>
                    If you disagree with changes, you can leave. No penalties.
                  </p>
                </div>
              </div>

              <div className="card border-2 border-[var(--accent-primary)]">
                <div className="text-center">
                  <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-4">
                    Questions? 💚
                  </h2>
                  <p className="text-[var(--text-secondary)] mb-4">
                    These terms should be clear. If they&apos;re not, that&apos;s our fault, not yours.
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    Contact us at <a href="mailto:hello@takia.org" className="text-[var(--accent-primary)] hover:underline">hello@takia.org</a>
                  </p>
                </div>
              </div>

              <div className="text-center text-sm text-[var(--text-disabled)]">
                <p>Last updated: December 21, 2025</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
