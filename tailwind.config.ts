import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx,html}',
    './components/**/*.{js,ts,jsx,tsx,mdx,html}',
    './app/**/*.{js,ts,jsx,tsx,mdx,html}',
    './src/**/*.{js,ts,jsx,tsx,mdx,html}'
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        md: '2rem'
      }
    },
    extend: {
      container: {
        screens: {
          '2xl': '80rem' // max-w-7xl
        }
      },
      colors: {
        // Core palette tokens
        ink: '#0b1020', // indigo night
        moon: '#c9d1e6', // soft silver
        sun: '#ffd66e', // warm yellow
        rose: '#b84a4a', // deep red
        lily: '#f3f0ea', // ivory
        laurel: '#6e8b6e', // muted green
        coin: '#d4af37', // antique gold
        smoke: '#64748b', // cool slate
        // Suit accents
        cups: '#3ba7e1',
        pentacles: '#8b8f5d',
        swords: '#8fb7d8',
        wands: '#e9773a'
      },
      fontFamily: {
        display: [
          'var(--font-display)',
          'Cinzel Decorative',
          'Marcellus SC',
          'ui-serif',
          'Georgia',
          'serif'
        ],
        serif: [
          'var(--font-serif)',
          'Cormorant Garamond',
          'Radley',
          'ui-serif',
          'Georgia',
          'serif'
        ],
        sans: [
          'var(--font-sans)',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'Segoe UI',
          'Arial',
          'sans-serif'
        ]
      },
      borderRadius: {
        DEFAULT: '1rem', // rounded-2xl default look
        card: '1.75rem'
      },
      boxShadow: {
        // soft, wide ambient
        altar: '0 20px 50px -20px rgba(0,0,0,0.5), 0 10px 20px -10px rgba(0,0,0,0.3)',
        // candle-like tight glow
        candle: '0 0 0 2px rgba(212,175,55,0.35), 0 10px 20px rgba(212,175,55,0.18)',
        // inner vignette and subtle gilt edge
        arcana:
          'inset 0 0 0 1px rgba(212,175,55,0.25), inset 0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)'
      },
      backgroundImage: {
        'gradient-night': 'linear-gradient(to bottom, #0b1020, #0b1020, #000000)',
        'gradient-parchment': 'linear-gradient(to bottom, #f5eddc, #efe6cf, #e6dcc3)',
        parchment: "url('/textures/parchment.png')",
        'card-back': "url('/textures/card-back.png')"
      },
      transitionTimingFunction: {
        candle: 'cubic-bezier(0.17, 0.67, 0.3, 1)',
        modal: 'cubic-bezier(0.2, 0.6, 0.2, 1)',
        flip: 'linear'
      },
      transitionDuration: {
        700: '700ms'
      }
    }
  },
  plugins: []
}

export default config
