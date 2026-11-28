/** @type {import('next').NextConfig} */
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";
const pageExtensions = ["tsx", "ts", "jsx", "js"];

const nextConfig = {
  ...(isStaticExport ? { output: "export" } : {}),
  // GitHub Pages serves the UI only. Keep request handlers in server builds.
  pageExtensions: isStaticExport ? pageExtensions : ["server.ts", ...pageExtensions],
  typedRoutes: false,
  trailingSlash: true,
  turbopack: {
    root: process.cwd()
  }
};

export default nextConfig;
