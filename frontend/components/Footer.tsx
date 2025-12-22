'use client';

import { motion } from 'framer-motion';

export function Footer() {
  const linkVariants = {
    hover: {
      x: 5,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.footer
      className="border-t border-[var(--border)] bg-[var(--bg-secondary)] py-12 px-4"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-serif font-semibold mb-4 text-[var(--brown)]">
              🥣 Takia
            </h3>
            <p className="text-[var(--text-secondary)] text-sm">
              Infrastructure for care. Built for crisis. Led by community. 🤝
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4 text-[var(--text-primary)]">Documentation 📚</h4>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <motion.li variants={linkVariants} whileHover="hover">
                <a
                  href="/how-it-works"
                  className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1"
                >
                  <span>⚙️</span> How It Works
                </a>
              </motion.li>
              <motion.li variants={linkVariants} whileHover="hover">
                <a
                  href="/manifesto"
                  className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1"
                >
                  <span>📜</span> Manifesto
                </a>
              </motion.li>
              <motion.li variants={linkVariants} whileHover="hover">
                <a
                  href="/privacy"
                  className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1"
                >
                  <span>🔒</span> Privacy
                </a>
              </motion.li>
              <motion.li variants={linkVariants} whileHover="hover">
                <a
                  href="/terms"
                  className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1"
                >
                  <span>📋</span> Terms
                </a>
              </motion.li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4 text-[var(--text-primary)]">Get Involved 💚</h4>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <motion.li variants={linkVariants} whileHover="hover">
                <a
                  href="/build"
                  className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1"
                >
                  <span>🛠️</span> Build
                </a>
              </motion.li>
              <motion.li variants={linkVariants} whileHover="hover">
                <a
                  href="/#contact"
                  className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1"
                >
                  <span>💌</span> Contact
                </a>
              </motion.li>
              <motion.li variants={linkVariants} whileHover="hover">
                <a
                  href="/partner"
                  className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1"
                >
                  <span>🤝</span> Partner
                </a>
              </motion.li>
              <motion.li variants={linkVariants} whileHover="hover">
                <a
                  href="/volunteer"
                  className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1"
                >
                  <span>🙋</span> Volunteer
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="mt-8 pt-8 border-t border-[var(--border)] text-center text-sm text-[var(--text-secondary)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.p
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="inline-block"
          >
            People feeding people. One plate at a time. 🍽️💖
          </motion.p>
        </motion.div>
      </div>
    </motion.footer>
  );
}
