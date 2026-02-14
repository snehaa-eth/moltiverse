/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'solid-chalk': ['SolidChalk', 'sans-serif'],
        'sketch-chalk': ['SketchChalk', 'sans-serif'],
      },
    },
    colors: {
      // Basic
      black: '#000000',
      white: '#ffffff',
      transparent: 'transparent',

      'board-green': '#4b2f88',
      'light-board-green': '#6b54c5',
      'dark-board-green': '#281a52',
      'chalk-white': '#fdf6ff',
      'light-chalk-white': '#f7edff',
      'dark-chalk-white': '#d0c0ff',
      'chalk-blue': '#d3c0ff',
      'light-chalk-blue': '#f5efff',
      'dark-chalk-blue': '#a299ff',
      'chalk-green': '#e0c8ff',
      'light-chalk-green': '#f9efff',
      'dark-chalk-green': '#c4b1ff',
      'chalk-pink': '#ffd8ff',
      'light-chalk-pink': '#fff2ff',
      'dark-chalk-pink': '#d4b2d7',
      'chalk-yellow': '#fff7ff',
      'light-chalk-yellow': '#fffafd',
      'dark-chalk-yellow': '#d7c2de',
      'ink': '#1a0b33',
      'button-violet': '#341a73',
      'button-violet-dark': '#220c45',

      // Surface
      'card-surface-1': '#ffffff',
      'card-surface-2': '#f0e6ff',
    },
  },
  plugins: [],
};
