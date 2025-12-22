# Takia Frontend

Next.js application for Takia platform.

## Structure

```
frontend/
├── app/              # Next.js 14 app directory
├── components/       # React components
├── lib/              # Utilities and helpers
├── public/           # Static assets
└── styles/           # Global styles
```

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000`

## Environment

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_CHUMA_API_URL=http://localhost:8001
```

## Testing

```bash
# Run tests
npm test

# Watch mode
npm run test:watch
```

## Design System

### Colors (Tailwind)

```js
brown: '#4A3428'      // Primary
wheat: '#F5EFE6'      // Background
clay: '#E6D6C9'       // Secondary
olive: '#6B7F5B'      // Actions
spice: '#C97A44'      // Accent
amber: '#D4A017'      // Warning
brick: '#8F3A2B'      // Error
```

### Typography

- **UI/Body:** Inter
- **Headings:** Source Serif 4

### Motion

- Duration: 200-300ms
- Easing: ease-out
- Calm, never flashy

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Radix UI** - Accessible components
- **Jest + fast-check** - Testing

## Principles

- Warm, grounded, human design
- Offline-first PWA
- Accessibility built in
- Dignity in every interaction
