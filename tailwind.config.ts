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
        'gis-blue': '#001F3F',
        'gis-dark-blue': '#0A1E3F',
        'gis-green': '#2D7A2D',
        'gis-light-green': '#4CAF50',
        'gis-accent': '#FF6B35',
        'gis-light': '#F5F5F5',
      },
      backgroundImage: {
        'gradient-gis': 'linear-gradient(135deg, #001F3F 0%, #0A1E3F 40%, #1a3a2a 70%, #2D7A2D 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(76, 175, 80, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(76, 175, 80, 0.4)' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(76, 175, 80, 0.3)',
        'glow-lg': '0 0 40px rgba(76, 175, 80, 0.4)',
      },
    },
  },
  plugins: [],
}

export default config
