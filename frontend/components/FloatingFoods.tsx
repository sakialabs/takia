'use client';

import { motion } from 'framer-motion';

interface FloatingFoodsProps {
  density?: 'light' | 'medium' | 'heavy';
  theme?: 'global' | 'cooking';
  className?: string;
}

export function FloatingFoods({ density = 'medium', theme = 'global', className = '' }: FloatingFoodsProps) {
  // Global diverse food emojis representing cuisines worldwide
  const globalFoods = [
    '🍲', '🥘', '🍛', '🥗', '🍜', '🥙', '🫓', '🍚', '🥟', '🍝',
    '🫔', '🍱', '🥠', '🌮', '🍕', '🥖', '🫕', '🥨', '🍢', '🧆',
  ];

  // Cooking-related emojis (heat, steam, sparkle)
  const cookingElements = [
    '🔥', '💨', '✨', '🌟', '💫', '⭐', '🌶️', '🧂', '🥄', '🍴',
  ];

  const emojis = theme === 'cooking' ? cookingElements : globalFoods;

  // Density determines how many emojis to show
  const counts = {
    light: 6,
    medium: 10,
    heavy: 15,
  };

  const count = counts[density];

  // Generate random positions and timings
  const floatingItems = Array.from({ length: count }, (_, i) => {
    const emoji = emojis[i % emojis.length];
    const positions = [
      { top: '8%', left: '5%' },
      { top: '15%', right: '8%' },
      { top: '25%', left: '12%' },
      { top: '35%', right: '15%' },
      { top: '45%', left: '8%' },
      { top: '55%', right: '10%' },
      { top: '65%', left: '15%' },
      { top: '75%', right: '12%' },
      { top: '85%', left: '10%' },
      { top: '20%', left: '50%' },
      { top: '40%', right: '45%' },
      { top: '60%', left: '48%' },
      { top: '30%', right: '30%' },
      { top: '70%', left: '35%' },
      { top: '50%', right: '50%' },
    ];

    const position = positions[i % positions.length];
    const duration = 6 + (i % 4) * 0.8; // 6-9.2 seconds
    const delay = (i % 5) * 0.4; // 0-1.6 seconds

    return {
      emoji,
      position,
      duration,
      delay,
      id: i,
    };
  });

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {floatingItems.map((item) => (
        <motion.div
          key={item.id}
          className="absolute text-4xl md:text-5xl opacity-15"
          style={{
            ...item.position,
          }}
          animate={{
            y: [-20, -40, -20],
            rotate: [-5, 8, -5],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
