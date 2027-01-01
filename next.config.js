/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed 'output: export' to enable API routes for gym finder
  trailingSlash: true,
  // Articles rewritten under new slugs; keep the old URLs working
  async redirects() {
    return [
      ['nz-protein-shake-showdown-tested-12-brands-shocking-results', 'nz-protein-powder-buying-guide'],
      ['5-minute-metabolism-hack-burns-300-calories-daily', '5-minute-workout-metabolism-myth'],
      ['why-90-percent-kiwis-doing-push-ups-wrong-how-fix', 'push-up-mistakes-how-to-fix'],
    ].map(([from, to]) => ({
      source: `/articles/${from}/`,
      destination: `/articles/${to}/`,
      permanent: true,
    }));
  },
  images: {
    // Optimizer enabled (we deploy on Vercel, not a static CDN export).
    // Allowlist the remote hosts used for article/workout imagery so
    // components can migrate from <img> to next/image.
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // Note: API routes access environment variables via process.env directly
  // No need to expose them in the env config which could leak to client-side code
}

export default nextConfig