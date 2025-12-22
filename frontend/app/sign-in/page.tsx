'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RetroButton } from '@/components/RetroButton';

export default function SignInPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-20 px-4">
        <div className="container mx-auto max-w-md">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <motion.div
                className="text-6xl mb-6"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                🔐
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-[var(--brown)] mb-4">
                Sign In
              </h1>
              <p className="text-[var(--text-secondary)]">
                Access your Takia account
              </p>
            </div>

            <div className="card">
              <div className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-all"
                    placeholder="••••••••"
                  />
                </div>

                <RetroButton variant="primary" fullWidth>
                  Sign In
                </RetroButton>

                <div className="text-center text-sm text-[var(--text-secondary)]">
                  <p>Don&apos;t have an account? <a href="/sign-up" className="text-[var(--accent-primary)] hover:underline">Sign up</a></p>
                  <p className="mt-2"><a href="/forgot-password" className="text-[var(--accent-primary)] hover:underline">Forgot password?</a></p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-[var(--border)] text-center">
                <p className="text-sm text-[var(--text-disabled)] italic">
                  🚧 Authentication coming soon
                </p>
                <p className="text-xs text-[var(--text-disabled)] mt-2">
                  This is a placeholder for the upcoming auth system
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
