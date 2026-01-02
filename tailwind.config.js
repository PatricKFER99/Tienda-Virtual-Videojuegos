/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        victory: {
          bg: '#030014',       // Fondo Espacio Profundo
          card: '#0f172a',     // Color base cartas
          primary: '#7000ff',  // Morado Eléctrico
          secondary: '#00c6ff',// Cian Brillante
          accent: '#ff0055',   // Rojo Neón (Ofertas)
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'], // Fuente Títulos
        inter: ['Inter', 'sans-serif'],       // Fuente Texto
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #2a8af6 0%, #a853ba 50%, #e92a67 100%)',
      }
    },
  },
  plugins: [],
}