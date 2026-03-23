import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          1: '#07080D',
          2: '#0E1018',
          3: '#141622',
          4: '#1A1D2E',
        },
        amber:  { DEFAULT: '#F5A623', dim: 'rgba(245,166,35,0.12)', border: 'rgba(245,166,35,0.22)' },
        teal:   { DEFAULT: '#00C9A7', dim: 'rgba(0,201,167,0.10)',  border: 'rgba(0,201,167,0.22)'  },
        blue:   { DEFAULT: '#4A9EFF', dim: 'rgba(74,158,255,0.10)', border: 'rgba(74,158,255,0.22)' },
        red:    { DEFAULT: '#FF5A5A', dim: 'rgba(255,90,90,0.10)',  border: 'rgba(255,90,90,0.22)'  },
        green:  { DEFAULT: '#4CAF74', dim: 'rgba(76,175,116,0.10)', border: 'rgba(76,175,116,0.22)' },
        purple: { DEFAULT: '#9B7FFF', dim: 'rgba(155,127,255,0.10)',border: 'rgba(155,127,255,0.22)'},
        muted:  { 1: '#E8EAF0', 2: '#7C8099', 3: '#4A4F6A' },
        border: { DEFAULT: 'rgba(255,255,255,0.07)', strong: 'rgba(255,255,255,0.13)' },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '12px',
        xl: '16px',
      },
      animation: {
        'fade-in': 'fadeIn 0.15s ease',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
