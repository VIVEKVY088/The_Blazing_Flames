/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B3D3B',
          light: '#0F4C4A',
          dark: '#072A28',
        },
        accent: {
          DEFAULT: '#D4AF37',
          light: '#E7B95A',
          dark: '#B8962F',
        },
        charcoal: '#0A0A0A',
        cream: '#F9F7F3',
        'warm-white': '#F5F0E8',
        gold: {
          50: '#FDF8E8',
          100: '#F9EEC5',
          200: '#F3DF8E',
          300: '#E7C84F',
          400: '#D4AF37',
          500: '#BF9628',
          600: '#9E791E',
          700: '#7D5D1A',
          800: '#5D4417',
          900: '#3D2B12',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'spotlight': 'spotlight 8s ease-in-out infinite',
        'scroll-down': 'scrollDown 2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { opacity: 0.8 },
          '50%': { opacity: 1 },
        },
        spotlight: {
          '0%, 100%': { transform: 'translate(-50%, -50%) rotate(0deg)' },
          '50%': { transform: 'translate(-50%, -50%) rotate(180deg)' },
        },
        scrollDown: {
          '0%': { transform: 'translateY(0)', opacity: 1 },
          '50%': { transform: 'translateY(10px)', opacity: 0.5 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37, #E7B95A, #D4AF37)',
        'dark-gradient': 'linear-gradient(180deg, #0A0A0A 0%, #0B3D3B 100%)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};