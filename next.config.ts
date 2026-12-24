import type { NextConfig } from "next";

const API_URL = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:4000' : 'https://stage.faithfightersforamerica.com');
// const API_URL = 'http://localhost:4000';
const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    turbopackUseSystemTlsCerts: true,
  },
  images: {
    qualities: [25, 50, 75, 90, 95, 100],
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  // Voting, tracking and membership pages were removed; keep old links working.
  async redirects() {
    const to = (destination: string, ...sources: string[]) =>
      sources.map((source) => ({ source, destination, permanent: false }));
    return [
      // Donors no longer need accounts; only help applicants register.
      { source: '/register', missing: [{ type: 'query' as const, key: 'intent', value: 'help' }], destination: '/donation', permanent: false },
      ...to('/dashboard/submit', '/submit-video'),
      ...to('/donation', '/vote', '/leaderboard', '/join', '/welcome', '/dashboard/subscription'),
      ...to('/dashboard/requests', '/dashboard', '/dashboard/vote', '/dashboard/activities', '/dashboard/impact/:id'),
      ...to('/campaigns', '/dashboard/campaigns', '/dashboard/leaderboard'),
    ];
  },
  // Proxy all /api/* requests to the NestJS backend (strips /api prefix).
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${API_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
