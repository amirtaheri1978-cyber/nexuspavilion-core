import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {
  async redirects() {
    return ["/sitemap.xml", "/llms.txt"].map((source) => ({
      source,
      has: [{ type: "host" as const, value: "procurement\\.nexuspavilion\\.com" }],
      destination: "https://nexuspavilion.com" + source,
      permanent: true,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bzntqnwoytdakmstbtyh.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

// Source-map upload stays disabled so local/CI builds do not require Sentry auth
// tokens or perform live provider uploads during Task 15-01.
export default withSentryConfig(nextConfig, {
  silent: true,
  disableLogger: true,
  sourcemaps: {
    disable: true,
  },
});
