/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Modern color palette
        primary: {
          50: '#F4F7FE',
          100: '#E9EFFE',
          200: '#C3D4FD',
          300: '#9DB9FC',
          400: '#769FFB',
          500: '#5085FA',
          600: '#2A6AF9',
          700: '#0445E5',
          800: '#0337BE',
          900: '#022997',
          DEFAULT: '#0445E5',
        },
        surface: {
          50: '#FFFFFF',
          100: '#F7F9FC',
          200: '#EEF2F8',
          300: '#E4EAF3',
          400: '#CFD9E8',
          500: '#A5B6CF',
          600: '#7D92B3',
          700: '#576F96',
          800: '#3A4E6E',
          900: '#1C2D47',
          DEFAULT: '#FFFFFF',
        },
        success: {
          light: '#ECFDF5',
          DEFAULT: '#10B981',
          dark: '#065F46',
        },
        error: {
          light: '#FEF2F2',
          DEFAULT: '#EF4444',
          dark: '#991B1B',
        },
        warning: {
          light: '#FFFBEB',
          DEFAULT: '#F59E0B',
          dark: '#92400E',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-roboto-mono)', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.75rem' }],
      },
      animation: {
        shimmer: 'shimmer 2s linear infinite',
        'price-flash-green': 'priceFlashGreen 0.75s cubic-bezier(0.4, 0, 0.2, 1)',
        'price-flash-red': 'priceFlashRed 0.75s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.2s ease-out',
        'slide-down': 'slideDown 0.2s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'fade-out': 'fadeOut 0.2s ease-in',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        priceFlashGreen: {
          '0%': { backgroundColor: 'rgba(16, 185, 129, 0.15)' },
          '50%': { backgroundColor: 'rgba(16, 185, 129, 0.075)' },
          '100%': { backgroundColor: 'transparent' },
        },
        priceFlashRed: {
          '0%': { backgroundColor: 'rgba(239, 68, 68, 0.15)' },
          '50%': { backgroundColor: 'rgba(239, 68, 68, 0.075)' },
          '100%': { backgroundColor: 'transparent' },
        },
        slideUp: {
          '0%': { transform: 'translateY(0.5rem)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-0.5rem)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
      },
      boxShadow: {
        'surface-sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        surface: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'surface-md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'surface-lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        highlight: '0 0 0 2px rgb(var(--ring))',
        glow: '0 0 15px rgb(var(--ring) / 0.25)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      spacing: {
        18: '4.5rem',
        112: '28rem',
        120: '30rem',
      },
      transitionDuration: {
        250: '250ms',
        350: '350ms',
      },
      transitionTimingFunction: {
        'bounce-sm': 'cubic-bezier(0.4, 2.5, 0.6, 1)',
      },
    },
  },
  plugins: [],
}