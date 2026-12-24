import type { NextConfig } from "next";

const config: NextConfig = {
  // The résumé used to be a PDF. Links to it still land on the page.
  redirects: async () => [{ source: "/lawrence-moore-resume.pdf", destination: "/resume", permanent: true }],
};

export default config;
