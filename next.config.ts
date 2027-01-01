import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // The notes page reads the filesystem, so the whole project is traced into its
  // server function. It only needs notes/ and content/.
  outputFileTracingExcludes: {
    "/*": ["./docs/**/*", "./public/**/*", "./scripts/**/*"],
  },
};

const withNextIntl = createNextIntlPlugin("./src/lib/utils/i18n/request.ts");
export default withNextIntl(nextConfig);
