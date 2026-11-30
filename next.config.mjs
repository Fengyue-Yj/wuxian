import { prepareReadingFont } from './scripts/prepare-reading-font.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/wuxian',
  images: {
    unoptimized: true,
  },
};

prepareReadingFont(nextConfig.basePath);

export default nextConfig;
