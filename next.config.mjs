/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [360, 640, 768, 1024, 1280, 1600],
    imageSizes: [96, 160, 256, 384],
  },
  compress: true,
  async redirects() {
    return [
      // Specific legacy /guides/ URLs first: single hop, no redirect chains.
      { source: '/guides/how-to-use-real-estate-and-land-as-proof-of-funds-for-your-visa', destination: '/guides', permanent: true },
      { source: '/guides/how-to-get-proof-of-funds', destination: '/how-to-get-proof-of-fund-in-nigeria', permanent: true },
      { source: '/guides/how-to-get-proof-of-funds-in-nigeria', destination: '/how-to-get-proof-of-fund-in-nigeria', permanent: true },
      { source: '/guides/australia-student-visa-proof-of-funds', destination: '/australia-student-visa-proof-of-funds-from-nigeria-2026-complete-requirements-guide', permanent: true },
      {
        source: '/guides/:slug',
        destination: '/:slug',
        permanent: true,
      },
      // Old listing page that duplicated /guides.
      { source: '/insights-updates', destination: '/guides', permanent: true },
      {
        source: '/home-2',
        destination: '/',
        permanent: true,
      },
      {
        source: '/australia-student-visa-proof-of-funds',
        destination: '/australia-student-visa-proof-of-funds-from-nigeria-2026-complete-requirements-guide',
        permanent: true,
      },
      {
        source: '/how-to-use-real-estate-and-land-as-proof-of-funds-for-your-visa',
        destination: '/guides',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/guides',
        permanent: true,
      },
      {
        source: '/how-to-get-proof-of-funds',
        destination: '/how-to-get-proof-of-fund-in-nigeria',
        permanent: true,
      },
      {
        source: '/how-to-get-proof-of-funds-in-nigeria',
        destination: '/how-to-get-proof-of-fund-in-nigeria',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
