import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 다크 베이스 — 깊이감 있는 near-black
        background: '#09090b',
        surface: '#18181b',
        'surface-2': '#27272a',
        // 브랜드 — 인디고(신뢰·기술) + 에메랄드(성장·친근함)
        primary: {
          DEFAULT: '#818cf8',  // soft indigo
          dark: '#6366f1',
          glow: 'rgba(129,140,248,0.15)',
        },
        secondary: {
          DEFAULT: '#34d399',  // emerald
          dark: '#10b981',
          glow: 'rgba(52,211,153,0.12)',
        },
        // 텍스트
        text: {
          DEFAULT: '#fafafa',
          muted: '#a1a1aa',
          subtle: '#52525b',
        },
        // 경계
        border: {
          DEFAULT: '#27272a',
          hover: '#3f3f46',
        },
      },
      fontFamily: {
        sans: ['Pretendard', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      fontSize: {
        display: ['3.75rem', { lineHeight: '1.1', fontWeight: '800' }],
        'display-sm': ['2.75rem', { lineHeight: '1.15', fontWeight: '800' }],
        h1: ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        h2: ['1.875rem', { lineHeight: '1.25', fontWeight: '700' }],
        h3: ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        glow: '0 0 40px rgba(129,140,248,0.12)',
        'glow-md': '0 0 60px rgba(129,140,248,0.18)',
        card: '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.6s ease forwards',
        typing: 'typing 3s steps(40) infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}

export default config