/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#050505',
          card: 'rgba(15, 15, 15, 0.65)',
          glow: 'rgba(212, 175, 55, 0.05)',
        },
        gold: {
          light: '#F3E5AB',
          DEFAULT: '#D4AF37',
          dark: '#AA7C11',
          glow: 'rgba(212, 175, 55, 0.3)',
        },
        cyber: {
          cyan: '#00f0ff',
          magenta: '#ff003c',
          blue: '#0066ff',
        }
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        'glass-gold': '0 8px 32px 0 rgba(212, 175, 55, 0.15), inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'glow-gold': '0 0 20px rgba(212, 175, 55, 0.25)',
        'glow-cyan': '0 0 20px rgba(0, 240, 255, 0.25)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
