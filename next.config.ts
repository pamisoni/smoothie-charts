// next.config.ts

import { withAxiom } from 'next-axiom';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Your existing Next.js configuration here
  reactStrictMode: true,
  // ... other configs
};

export default withAxiom(nextConfig);