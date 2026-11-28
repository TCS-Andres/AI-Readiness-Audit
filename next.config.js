/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Served at itsandresdiaz.com/audit through a rewrite on the website.
  // Keep in sync with BASE_PATH in src/lib/base-path.ts.
  basePath: "/audit",
  async redirects() {
    return [
      // The bare tcs-audit.vercel.app root sends people to the audit.
      { source: "/", destination: "/audit", basePath: false, permanent: false },
    ];
  },
};

module.exports = nextConfig;
