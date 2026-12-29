/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rift: {
          50: 'rgb(var(--rift-50) / <alpha-value>)',
          100: 'rgb(var(--rift-100) / <alpha-value>)',
          200: 'rgb(var(--rift-200) / <alpha-value>)',
          300: 'rgb(var(--rift-300) / <alpha-value>)',
          400: 'rgb(var(--rift-400) / <alpha-value>)',
          500: 'rgb(var(--rift-500) / <alpha-value>)',
          600: 'rgb(var(--rift-600) / <alpha-value>)',
          700: 'rgb(var(--rift-700) / <alpha-value>)',
          800: 'rgb(var(--rift-800) / <alpha-value>)',
          900: 'rgb(var(--rift-900) / <alpha-value>)',
          950: 'rgb(var(--rift-950) / <alpha-value>)',
          background: 'rgb(var(--rift-background) / <alpha-value>)',
          panel: 'rgb(var(--rift-panel) / <alpha-value>)',
          raised: 'rgb(var(--rift-raised) / <alpha-value>)',
          active: 'rgb(var(--rift-active) / <alpha-value>)',
        },
        facility: {
          bg: '#050000',
          dark: '#030000',
          panel: 'rgba(15, 0, 0, 0.82)',
          border: 'rgba(192, 0, 0, 0.3)',
          borderHover: 'rgba(255, 26, 26, 0.6)',
        },
        neon: {
          cyan: '#FF1A1A',
          blue: '#C00000',
          violet: '#8B0000',
          purple: '#A81C1C',
          pink: '#E53E3E',
          green: '#22C55E',
          red: '#FF3333',
          amber: '#F59E0B',
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        code: ['Fira Code', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(255, 26, 26, 0.5), inset 0 0 15px rgba(255, 26, 26, 0.25)',
        'neon-cyan-lg': '0 0 35px rgba(255, 26, 26, 0.7), 0 0 15px rgba(192, 0, 0, 0.5)',
        'neon-violet': '0 0 15px rgba(192, 0, 0, 0.5), inset 0 0 15px rgba(139, 0, 0, 0.3)',
        'neon-blue': '0 0 15px rgba(192, 0, 0, 0.5)',
        'neon-green': '0 0 20px rgba(34, 197, 94, 0.5)',
        'neon-red': '0 0 25px rgba(255, 26, 26, 0.7)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.85)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'hologram': 'hologramFlicker 4s ease-in-out infinite',
        'lock-pulse': 'lockPulse 1.5s ease-in-out infinite',
        'matrix-rain': 'matrixRain 20s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.5))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 20px rgba(0, 229, 255, 0.9))' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        hologramFlicker: {
          '0%, 100%': { opacity: '0.9' },
          '33%': { opacity: '0.7' },
          '66%': { opacity: '0.95' },
          '85%': { opacity: '0.8' },
        },
        lockPulse: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 15px rgba(0, 229, 255, 0.4)' },
          '50%': { transform: 'scale(1.02)', boxShadow: '0 0 25px rgba(0, 229, 255, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}
