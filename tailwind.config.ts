import type { Config } from 'tailwindcss'

/**
 * Design tokens Helen Carvalho Doces Finos.
 * A paleta e fechada de proposito: seis valores, nenhum a mais.
 */
const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.5rem', md: '2.5rem', lg: '4rem' },
      screens: { '2xl': '1360px' },
    },
    extend: {
      colors: {
        olive: {
          DEFAULT: '#7E8F55',
          dark: '#59663E',
        },
        champagne: {
          DEFAULT: '#C5A46A',
          soft: '#E2D3B4',
        },
        cream: {
          DEFAULT: '#F6F2EA',
          deep: '#EFE8DA',
        },
        cocoa: {
          DEFAULT: '#5B4030',
          soft: '#8A6B57',
        },
        ink: '#2F2A24',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Escala editorial. Titulos respiram, corpo permanece legivel.
        eyebrow: ['0.6875rem', { lineHeight: '1', letterSpacing: '0.22em' }],
        'display-sm': ['2.5rem', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        'display-md': ['3.5rem', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        'display-lg': ['4.75rem', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-xl': ['6rem', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
      },
      letterSpacing: {
        widest: '0.22em',
        wider: '0.14em',
      },
      maxWidth: {
        prose: '46ch',
        measure: '58ch',
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '3px',
        md: '4px',
        lg: '6px',
      },
      boxShadow: {
        // Sombras discretas. Nunca dramaticas.
        card: '0 1px 2px rgba(91, 64, 48, 0.04), 0 12px 32px -20px rgba(91, 64, 48, 0.22)',
        lift: '0 2px 4px rgba(91, 64, 48, 0.05), 0 26px 56px -28px rgba(91, 64, 48, 0.3)',
        drawer: '-24px 0 60px -30px rgba(47, 42, 36, 0.35)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'accordion-down': 'accordion-down 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        'accordion-up': 'accordion-up 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
