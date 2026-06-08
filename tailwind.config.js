/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#3B9ECC',
          dark: '#1A6B99',
          light: '#D6EEF8',
          mist: '#EBF5FB',
        },
        midnight: '#0F1C2E',
        'slate-text': '#4A5568',
        chalk: '#F7F9FB',
        accent: '#E8A020',
        endurance: '#2D9E6B',
        rule: '#E2EBF0',
      },
      fontFamily: {
        display: ['var(--font-barlow-condensed)', 'sans-serif'],
        heading: ['var(--font-barlow)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(4.5rem,11vw,9rem)', { lineHeight: '0.88', letterSpacing: '-0.035em' }],
        'section-hero': ['clamp(3rem,7vw,5.5rem)', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
        'section-title': ['clamp(2.25rem,5vw,3.75rem)', { lineHeight: '1.0', letterSpacing: '-0.025em' }],
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
      },
      boxShadow: {
        card: '0 4px 24px rgba(15,28,46,0.08)',
        'card-hover': '0 12px 40px rgba(15,28,46,0.14)',
        cta: '0 4px 28px rgba(59,158,204,0.32)',
        'cta-lg': '0 8px 40px rgba(59,158,204,0.40)',
        subtle: '0 2px 12px rgba(15,28,46,0.05)',
      },
      borderRadius: {
        card: '16px',
        btn: '9999px',
      },
    },
  },
  plugins: [],
}
