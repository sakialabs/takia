'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function VolunteerPage() {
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
                🙋
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-[var(--brown)] mb-6">
                Volunteer with Takia
              </h1>
              <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
                We are looking for people who care. No special skills needed. Just show up with respect.
              </p>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  What You&apos;ll Do 🥣
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🍞</span>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">Food Pickup & Delivery</h3>
                      <p>Help collect surplus food from donors and deliver meals to pickup hubs or recipients.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🍲</span>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">Kitchen Support</h3>
                      <p>Assist with meal preparation, packaging, and coordination at community kitchens.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📋</span>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">Coordination</h3>
                      <p>Help manage schedules, communicate with partners, and keep operations running smoothly.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-[var(--bg-secondary)]">
                <h2 className="text-2xl font-serif font-semibold text-[var(--brown)] mb-4">
                  What We Offer You
                </h2>
                <ul className="space-y-3 text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span>💚</span>
                    <span>Meaningful work that directly feeds people</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🛡️</span>
                    <span>Safety protocols and volunteer protection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>🤝</span>
                    <span>Supportive community and clear guidance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>⏸️</span>
                    <span>Flexibility to pause or step back anytime</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-6">
                  Our Promise to You
                </h2>
                <div className="space-y-3 text-[var(--text-secondary)] leading-relaxed">
                  <p>You do not need to explain yourself.</p>
                  <p>You do not need to save anyone.</p>
                  <p className="text-[var(--accent-primary)] font-medium text-lg">
                    You just need to show up with respect.
                  </p>
                  <p className="pt-4">
                    We protect our volunteers. We respect your time. You can pause or step back anytime.
                  </p>
                  <p className="font-medium text-[var(--text-primary)]">
                    If you believe no one should go hungry while food is wasted, you belong here.
                  </p>
                </div>
              </div>

              <motion.div
                className="card bg-[var(--bg-secondary)] text-center border border-[var(--border)]"
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="max-w-2xl mx-auto py-4">
                  <h2 className="text-3xl font-serif font-semibold text-[var(--brown)] mb-4">
                    Ready to Get Started? 🥣
                  </h2>
                  <p className="mb-6 text-[var(--text-secondary)]">
                    Join our community of volunteers making a real difference. No experience needed, just bring your care and respect.
                  </p>
                  <button className="inline-flex items-center gap-2 px-10 py-4 bg-[var(--brown)] text-[var(--bg-primary)] rounded-lg font-semibold text-lg transition-all duration-200 hover:shadow-[0_2px_4px_rgba(74,52,40,0.3),0_4px_8px_rgba(74,52,40,0.2)]">
                    Sign Up to Volunteer
                  </button>
                  <p className="text-sm text-[var(--text-disabled)] mt-4">
                    Coming soon: Volunteer application and onboarding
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
