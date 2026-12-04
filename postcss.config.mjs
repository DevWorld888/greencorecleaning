// Tailwind for webpack builds (production on Hostinger, whose build servers
// can't run Turbopack). Local dev uses Turbopack with the
// @tailwindcss/turbopack loader in next.config.mjs.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
