import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F4C3A',
          50: '#E8F5F0',
          100: '#C5E5D8',
          200: '#9FCCB8',
          300: '#79B398',
          400: '#4A8B6E',
          500: '#0F4C3A',
          600: '#0C3D2E',
          700: '#092E23',
          800: '#061F18',
          900: '#03100C',
        },
        secondary: {
          DEFAULT: '#E6E0F8',
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#E6E0F8',
          300: '#D4C9F0',
          400: '#B8A8E0',
          500: '#9C87D0',
          600: '#8067C0',
          700: '#6447B0',
          800: '#4827A0',
          900: '#2C0790',
        },
        accent: {
          DEFAULT: '#D4AF37',
          50: '#FBF7E8',
          100: '#F7EFD1',
          200: '#F3E7BA',
          300: '#E8D49A',
          400: '#D4AF37',
          500: '#C19F2E',
          600: '#A88F25',
          700: '#8F7F1C',
          800: '#766F13',
          900: '#5D5F0A',
        },
        background: '#FFFFFF',
        'secondary-bg': '#F0F9F5',
        'text-primary': '#1E293B',
        'text-secondary': '#64748B',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        border: 'hsl(var(--border))',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      maxWidth: {
        '8xl': '1400px',
        '9xl': '1600px',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 20px rgba(212, 175, 55, 0.3)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      transitionDuration: {
        '400': '400ms',
      },
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
  plugins: [],
}
export default config