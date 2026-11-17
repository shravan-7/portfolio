import type { NextConfig } from "next";

// The whole site is static. `next build` writes it to out/, which Cloudflare
// Pages serves as plain files.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default config;
