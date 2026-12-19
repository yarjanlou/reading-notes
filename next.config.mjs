import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();
const basePath = process.env.PAGES_BASE_PATH;

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  ...(basePath !== undefined && { output: 'export', basePath, trailingSlash: true }),
};

export default withMDX(config);
