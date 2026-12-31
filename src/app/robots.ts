import type { MetadataRoute } from "next";
import { getDeploymentInfo } from "@/lib/vercelEnv";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const { isProduction, productionUrl } = getDeploymentInfo();

  // Block search engines from indexing Vercel Preview / pre-production URLs.
  if (!isProduction) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(productionUrl ? { sitemap: `${productionUrl}/sitemap.xml` } : {}),
  };
}
