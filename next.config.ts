import type { NextConfig } from "next";

const replitDomains = [
  process.env.REPLIT_DEV_DOMAIN,
  ...(process.env.REPLIT_DOMAINS ? process.env.REPLIT_DOMAINS.split(",") : []),
].filter((v): v is string => Boolean(v));

const nextConfig: NextConfig = {
  // Allow all hosts in dev since Replit's preview domain can rotate.
  allowedDevOrigins: [...new Set([...replitDomains, "127.0.0.1", "localhost"])],
};

export default nextConfig;
