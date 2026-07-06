import type { Config } from 'tailwindcss';

// The dark espresso palette. Kept in sync with the CSS variables in
// app/globals.css so every colour has a single source of truth.
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#1A0F07',
        surface: '#2A1A0C',
        raised: '#3A2A18',
        border: '#4A3A28',
        cream: '#F5E6C8',
        muted: '#A89070',
        primary: '#C47B1A',
        accent: '#E8A838',
        // Rating scale, used on sliders, badges and the radar chart.
        low: '#DC2626',
        mid: '#F59E0B',
        high: '#22C55E',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
