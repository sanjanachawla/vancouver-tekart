import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isGithubPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(isGithubPages
    ? {
        output: "export",
        basePath: "/vancouver-tekart",
        assetPrefix: "/vancouver-tekart/",
        trailingSlash: true,
        images: {
          unoptimized: true
        }
      }
    : {}),
  turbopack: {
    root: __dirname
  }
};

export default nextConfig;
