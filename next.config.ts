import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The official address is https://www.travailaway.info. Anyone who
      // arrives on the bare domain is sent to the same page on www.
      {
        source: "/:path*",
        has: [{ type: "host", value: "travailaway.info" }],
        destination: "https://www.travailaway.info/:path*",
        permanent: true,
      },
      // Old "Work with us" address, kept so any old link still works.
      { source: "/work-with-us", destination: "/volunteer", permanent: false },
    ];
  },
};

export default nextConfig;
