export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink: '#080B16', surface: '#0E1324', line: 'rgba(148,163,184,0.14)' },
    fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    keyframes: { float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } } },
    animation: { float: 'float 6s ease-in-out infinite' }
  } },
  plugins: []
}
