// إعدادات Tailwind منقولة حرفيًا من شاشات الستيتش (دمج الـ78 شاشة بلا تعارض) — stitch.config.json
const stitch = require('./stitch.config.json');

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...stitch,
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
