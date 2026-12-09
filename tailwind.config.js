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
        drip: {
          bg: '#080808',
          secondary: '#151515',
          card: '#121214',
          accent: '#D10A24',
          accentHover: '#b5081e',
          text: '#FFFFFF',
          muted: '#A5A5A5',
          border: '#222225',
          redGlow: 'rgba(209, 10, 36, 0.4)',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        display: ['"Syne"', '"Outfit"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'carbon-pattern': "radial-gradient(#1a1a1e 15%, transparent 16%), radial-gradient(#1a1a1e 15%, transparent 16%)",
      },
      animation: {
        'glow-pulse': 'glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'laser-sweep': 'laserSweep 2.5s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: 0.6, filter: 'drop-shadow(0 0 15px rgba(209, 10, 36, 0.4))' },
          '50%': { opacity: 1, filter: 'drop-shadow(0 0 30px rgba(209, 10, 36, 0.85))' },
        },
        laserSweep: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
