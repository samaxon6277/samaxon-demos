/** @type {import('next').NextConfig} */
const staticExport = process.env.STATIC_EXPORT === '1';
export default {
  reactStrictMode: false,
  transpilePackages: ['three'],
  ...(staticExport ? {
    output: 'export',
    basePath: process.env.STATIC_BASE || '',
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
};
