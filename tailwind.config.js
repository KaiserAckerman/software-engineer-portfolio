/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      // Los valores viven en src/styles.scss, uno por tema.
      colors: {
        ground: 'var(--ground)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        accent: 'var(--accent)',
        'on-accent': 'var(--on-accent)',
        field: 'var(--field)',
        'on-field': 'var(--on-field)',
        'on-field-muted': 'var(--on-field-muted)',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'Arial', 'sans-serif'],
      },
      maxWidth: { page: '76rem' },
    },
  },
  plugins: [],
};
