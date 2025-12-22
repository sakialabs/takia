import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Takia brand colors - warm, grounded, human
        brown: '#4A3428',
        wheat: '#F5EFE6',
        clay: '#E6D6C9',
        olive: '#6B7F5B',
        spice: '#C97A44',
        amber: '#D4A017',
        brick: '#8F3A2B',
        text: '#2B1E16',
        textMuted: '#5C4A3F',
        textDisabled: '#9B8A80',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Source Serif 4', 'Georgia', 'serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '12px',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
