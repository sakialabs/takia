'use client';

import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import type { MouseEvent } from 'react';

interface Ripple {
  x: number;
  y: number;
  id: number;
}

interface RetroButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  fullWidth?: boolean;
}

export function RetroButton({ 
  href, 
  onClick, 
  children, 
  variant = 'primary',
  className = '',
  fullWidth = false,
}: RetroButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const buttonRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

  const handleClick = (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const newRipple: Ripple = { x, y, id: Date.now() };
      setRipples([...ripples, newRipple]);
      
      // Remove ripple after animation
      setTimeout(() => {
        setRipples((prev: Ripple[]) => prev.filter((r: Ripple) => r.id !== newRipple.id));
      }, 600);
    }
    
    if (onClick) onClick();
  };

  const baseClasses = `
    relative overflow-hidden rounded-lg font-medium transition-all duration-200
    ${fullWidth ? 'w-full' : 'inline-flex'} items-center justify-center gap-2
  `;

  const variantClasses = {
    primary: 'px-6 py-3 bg-[var(--brown)] text-[var(--bg-primary)] hover:shadow-[0_2px_4px_rgba(74,52,40,0.3),0_4px_8px_rgba(74,52,40,0.2)]',
    secondary: 'px-4 py-2 bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border)] hover:bg-[var(--bg-card)]',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  const motionProps = {
    ref: buttonRef as React.RefObject<HTMLAnchorElement> & React.RefObject<HTMLButtonElement>,
    className: combinedClasses,
    onClick: handleClick,
    whileHover: { 
      scale: 1.03, 
      y: -2,
      rotate: variant === 'primary' ? [0, -1, 1, 0] : 0,
    },
    whileTap: { 
      scale: 0.97, 
      y: 2,
      filter: 'brightness(0.9)',
    },
    transition: { 
      type: "spring", 
      stiffness: 400, 
      damping: 17,
    },
  };

  const content = (
    <>
      {children}
      {/* Ripple effects */}
      {ripples.map((ripple: Ripple) => (
        <motion.span
          key={ripple.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 0,
            height: 0,
            opacity: 0.6,
          }}
          initial={{ width: 0, height: 0, opacity: 0.6 }}
          animate={{ 
            width: 300, 
            height: 300, 
            opacity: 0,
            x: -150,
            y: -150,
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </>
  );

  if (href) {
    return (
      <motion.a href={href} {...motionProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button {...motionProps}>
      {content}
    </motion.button>
  );
}
