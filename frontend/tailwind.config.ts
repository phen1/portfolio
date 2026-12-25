import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

export default <Partial<Config>>{
  darkMode: 'class',
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#05060A',
          900: '#07080D',
          850: '#0B0E17',
          800: '#0F1320',
          700: '#161C2E',
          600: '#1F2740',
        },
        cyanlux: {
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
        },
        champagne: {
          300: '#F3D092',
          400: '#E5B567',
          500: '#C99542',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glass': '0 24px 64px -24px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'glow-cyan': '0 0 40px -10px rgba(56, 189, 248, 0.45)',
        'glow-gold': '0 0 36px -12px rgba(229, 181, 103, 0.35)',
      },
      backgroundImage: {
        'grid-subtle': 'linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)',
        'radial-spotlight': 'radial-gradient(60% 60% at 50% 0%, rgba(56, 189, 248, 0.14) 0%, rgba(7, 8, 13, 0) 72%)',
      },
      backgroundSize: {
        'grid-48': '48px 48px',
      },
    },
  },
  plugins: [typography],
}
