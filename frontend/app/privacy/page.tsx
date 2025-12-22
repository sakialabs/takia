'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function PrivacyPage() {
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
                🛡️
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-[var(--brown)] mb-6">
                Privacy Policy
              </h1>
              <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
                Privacy by design. Dignity by default. No surveillance, no tracking, no extraction.
              </p>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Our Philosophy 💚
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                  <p>
                    Privacy is not a feature. It&apos;s a foundation. Takia is built on the principle that people deserve dignity, and dignity requires privacy.
                  </p>
                  <p className="text-[var(--accent-primary)] font-medium">
                    We collect the minimum data needed to coordinate care. Nothing more.
                  </p>
                </div>
              </div>

              <div className="card bg-[var(--bg-secondary)]">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  What We Collect
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                      <span>🙋</span> Volunteers & Partners:
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm ml-6">
                      <li>• Name and contact info (for coordination)</li>
                      <li>• Role and availability</li>
                      <li>• Task history (for reliability, not ranking)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                      <span>🏠</span> Kitchens:
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm ml-6">
                      <li>• Public: Neutral name, approximate location, capacity</li>
                      <li>• Private: Actual address, coordinator contacts (verified only)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                      <span>🎫</span> Recipients:
                    </h3>
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm ml-6">
                      <li>• Anonymous tokens only (no names stored)</li>
                      <li>• Pickup times and locations</li>
                      <li>• Delivery exceptions (mobility, safety needs)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  What We Don&apos;t Collect
                </h2>
                <ul className="space-y-3 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>Recipient names:</strong> Never stored in any database. Tokens only.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>Tracking cookies:</strong> No third-party analytics or ad networks.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>Browsing history:</strong> We don&apos;t track what you do outside Takia.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>Social graphs:</strong> We don&apos;t map relationships or connections.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🚫</span>
                    <span><strong>Behavioral profiles:</strong> No scoring, ranking, or profiling.</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  How We Use Data
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)]">
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2">Coordination:</h3>
                    <p className="text-sm">Match surplus food with kitchens. Schedule pickups and deliveries. Send notifications.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2">Safety:</h3>
                    <p className="text-sm">Verify kitchen legitimacy. Track food safety incidents. Protect volunteers.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2">Improvement:</h3>
                    <p className="text-sm">Understand what works. Fix what doesn&apos;t. Always anonymized, never individual.</p>
                  </div>
                  <p className="text-[var(--accent-primary)] font-medium pt-4">
                    We never sell data. We never share it with advertisers. We never use it for profit.
                  </p>
                </div>
              </div>

              <div className="card bg-[var(--bg-secondary)]">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Data Storage & Security
                </h2>
                <ul className="space-y-3 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span>🔒</span>
                    <span><strong>Encryption:</strong> Data encrypted in transit (TLS) and at rest.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🗄️</span>
                    <span><strong>Minimal retention:</strong> We delete data when it&apos;s no longer needed.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🛡️</span>
                    <span><strong>Access control:</strong> Only verified coordinators see sensitive data.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>📋</span>
                    <span><strong>Audit logs:</strong> Who accessed what, when. Accountability without surveillance.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🌍</span>
                    <span><strong>Local first:</strong> Data stays in your region when possible.</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Your Rights
                </h2>
                <ul className="space-y-3 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span><strong>Access:</strong> See what data we have about you.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span><strong>Export:</strong> Download your data in a readable format.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span><strong>Correct:</strong> Fix errors in your information.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span><strong>Delete:</strong> Request deletion. We comply within 30 days.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>✓</span>
                    <span><strong>Object:</strong> Opt out of any data use you disagree with.</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Third Parties
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)]">
                  <p>
                    We use minimal third-party services. Only what&apos;s necessary for infrastructure (hosting, email). Never for tracking or ads.
                  </p>
                  <p>
                    Any third party we use must meet our privacy standards. If they don&apos;t, we find alternatives.
                  </p>
                </div>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Changes to Policy
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)]">
                  <p>
                    We may update this policy as Takia evolves. We will notify you of changes and give you time to review.
                  </p>
                  <p>
                    If changes reduce your privacy, we will ask for your consent. If you disagree, you can leave with your data.
                  </p>
                </div>
              </div>

              <div className="card border-2 border-[var(--accent-primary)]">
                <div className="text-center">
                  <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-4">
                    Questions? 🛡️
                  </h2>
                  <p className="text-[var(--text-secondary)] mb-4">
                    Privacy should be clear. If something here confuses you, let us know.
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    Contact us at <a href="mailto:privacy@takia.org" className="text-[var(--accent-primary)] hover:underline">privacy@takia.org</a>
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
