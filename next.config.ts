import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin();

const repoName = "doctor-docs";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || `/${repoName}`;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath,
};

export default withNextIntl(nextConfig);
