/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['@chakra-ui/react'],
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'uploads.mangadex.org' },
      { protocol: 'https', hostname: 'mangadex.org' },
      { protocol: 'https', hostname: 'cdn.myanimelist.net' },
    ],
  },
};

export default nextConfig;
