'use client';

import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import { RetroButton } from './RetroButton';

export function Header() {
  const linkVariants = {
    hover: {
      y: -2,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.header
      className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg-card)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg-card)]/60"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <motion.a
          href="/"
          className="flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <h1 className="text-2xl font-serif font-semibold text-[var(--brown)] m-0">
            🥣 Takia
          </h1>
          <span className="text-sm text-[var(--text-secondary)] hidden sm:inline">
            Infrastructure for care
          </span>
        </motion.a>

        <nav className="flex items-center gap-4">
          <motion.a
            href="/#about"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors relative hidden md:inline"
            variants={linkVariants}
            whileHover="hover"
          >
            About
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent-primary)]"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
          </motion.a>
          <motion.a
            href="/#chuma"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors relative hidden lg:inline"
            variants={linkVariants}
            whileHover="hover"
          >
            Chuma
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent-primary)]"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
          </motion.a>
          <motion.a
            href="/#contact"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors relative hidden sm:inline"
            variants={linkVariants}
            whileHover="hover"
          >
            Contact
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent-primary)]"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
          </motion.a>
          <ThemeToggle />
          <RetroButton href="/sign-in" variant="secondary" className="text-sm">
            Sign In
          </RetroButton>
          <RetroButton href="/get-involved" variant="primary" className="text-sm">
            Get Involved
          </RetroButton>
        </nav>
      </div>
    </motion.header>
  );
}
