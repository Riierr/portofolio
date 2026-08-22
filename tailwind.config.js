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
        background: {
          DEFAULT: '#f8fafc',
          card: '#ffffff',
          glass: 'rgba(255, 255, 255, 0.85)',
          muted: '#f1f5f9',
        },
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0284c7',
          600: '#0369a1',
          700: '#075985',
        },
        accent: {
          blue: '#2563eb',
          cyan: '#0284c7',
          indigo: '#4f46e5',
          purple: '#7c3aed',
          emerald: '#059669',
          amber: '#d97706',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px 0 rgba(15, 23, 42, 0.04)',
        'soft-md': '0 8px 24px -4px rgba(15, 23, 42, 0.08)',
        'soft-xl': '0 20px 40px -10px rgba(15, 23, 42, 0.1)',
        'glow-blue': '0 0 25px -4px rgba(2, 132, 199, 0.25)',
        'glow-indigo': '0 0 25px -4px rgba(79, 70, 229, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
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
