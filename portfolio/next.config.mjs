/** @type {import('next').NextConfig} */
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  reactStrictMode: false,
  turbopack: {
    root: appRoot,
  },
};

export default nextConfig;
