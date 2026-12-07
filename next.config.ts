import type { NextConfig } from "next";

const config: NextConfig = {
  // Reading the whole commit history takes a while; the default is 60s.
  staticPageGenerationTimeout: 180,
};

export default config;
