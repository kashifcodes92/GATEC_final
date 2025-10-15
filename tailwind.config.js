module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'gatec-navy': '#000C18',
        'gatec-footer': '#000A13',
        'gatec-accent': '#0097FF',
        'gatec-accent-light': '#22C8FF',
        'gatec-text': '#B9C3D0'
      }
    }
  },
  // SAFELIST: Ensures brand colors for social icons are included in the build
  safelist: [
    'text-blue-600',
    'text-blue-700',
    'text-sky-400',
    'text-red-600',
  ],
  plugins: []
}