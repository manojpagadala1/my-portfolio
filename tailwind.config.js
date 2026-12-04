/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#04070d',
        abyss: '#070d18',
        midnight: '#0b1324',
        emeraldNeon: '#00f5a0',
        cyanNeon: '#00d9f5',
        violetNeon: '#8b5cf6',
      },
      boxShadow: {
        glow: '0 0 30px rgba(0, 245, 160, 0.18)',
        glowCyan: '0 0 30px rgba(0, 217, 245, 0.2)',
      },
    },
  },
  plugins: [],
};
