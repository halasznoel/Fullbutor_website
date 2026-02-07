/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {}, // Ez a változás a kulcs!
    autoprefixer: {},
  },
};

export default config;
