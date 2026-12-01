import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
    './components/**/*.{vue,js,ts,jsx,tsx}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}'
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Archivo', 'sans-serif'],
        body: ['Barlow', 'sans-serif']
      },
      colors: {
        navy: {
          950: '#070B16',
          900: '#0B1A3A',
          850: '#0E2046',
          800: '#102552',
          700: '#18346E'
        },
        gold: {
          300: '#FDE08B',
          400: '#F8CA57',
          500: '#F3B62B',
          600: '#D99B16'
        },
        brandOrange: {
          400: '#FB923C',
          500: '#FF7A1A',
          600: '#EA580C'
        },
        steel: '#C9D1DB',
        lightBg: '#F4F6FA'
      },
      animation: {
        'spin-slow': 'spin 26s linear infinite',
        'spin-reverse-slower': 'spinReverse 38s linear infinite',
        'float-seal': 'floatSeal 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'drive-road': 'driveRoad 3.5s linear infinite'
      },
      keyframes: {
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' }
        },
        floatSeal: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' }
        },
        driveRoad: {
          '0%': { left: '-15%' },
          '100%': { left: '115%' }
        }
      }
    }
  }
}
