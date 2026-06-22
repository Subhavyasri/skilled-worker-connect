/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f6fa',
          100: '#e9edf5',
          200: '#cbd6e8',
          300: '#9cb3d5',
          400: '#688abd',
          500: '#466aa1',
          600: '#345080',
          700: '#273c61',
          800: '#17243c', // SaaS Elevation shade
          900: '#0a101f', // Dark Navy
          950: '#040712', // Near-Black Navy
        },
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#10b981', // Emerald Accents
          600: '#059669',
          700: '#047857',
        },
        cyan: {
          400: '#22d3ee', // Cyan Glow Accents
          500: '#06b6d4',
          600: '#0891b2',
        }
      },
      boxShadow: {
        // Neumorphism Shadows for Navy Background
        'neumorphic-flat': '6px 6px 14px #020308, -6px -6px 14px #0d162a',
        'neumorphic-pressed': 'inset 4px 4px 10px #020308, inset -4px -4px 10px #0d162a',
        'neumorphic-button': '4px 4px 10px #020308, -4px -4px 10px #0d162a',
        
        // Claymorphism Shadows for soft 3D bubbles
        'clay-emerald': 'inset 0 4px 6px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.35), 0 8px 16px -3px rgba(16,185,129,0.3)',
        'clay-cyan': 'inset 0 4px 6px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.35), 0 8px 16px -3px rgba(6,182,212,0.3)',
        'clay-amber': 'inset 0 4px 6px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.35), 0 8px 16px -3px rgba(245,158,11,0.3)',
        'clay-red': 'inset 0 4px 6px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.35), 0 8px 16px -3px rgba(239,68,68,0.3)',
        
        // Neon Glow Highlights
        'cyan-glow': '0 0 15px rgba(6, 182, 212, 0.45)',
        'emerald-glow': '0 0 15px rgba(16, 185, 129, 0.45)',
        'red-glow': '0 0 15px rgba(239, 68, 68, 0.45)',
        'glass-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.35), 0 0 1px rgba(255, 255, 255, 0.1) inset',
      },
      animation: {
        'aurora': 'aurora 25s infinite alternate ease-in-out',
        'float-slow': 'float 7s ease-in-out infinite',
        'float-fast': 'float 3.5s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite linear',
        'pulse-glow': 'pulse-glow 2.5s infinite ease-in-out',
      },
      keyframes: {
        aurora: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(40px, -60px) scale(1.15)' },
          '100%': { transform: 'translate(-20px, 30px) scale(0.9)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1deg)' },
        },
        shimmer: {
          '0%': { 'background-position': '-200% 0' },
          '100%': { 'background-position': '200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
