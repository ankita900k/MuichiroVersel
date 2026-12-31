import { NextResponse } from "next/server";
import { getDeploymentInfo } from "@/lib/vercelEnv";

export const dynamic = "force-dynamic";

export function GET() {
  const info = getDeploymentInfo();
  // Returns only non-sensitive Vercel deployment metadata for QA checks.
  return NextResponse.json({
    environment: info.environment,
    isProduction: info.isProduction,
    isPreview: info.isPreview,
    branch: info.branch || null,
    commit: info.commitSha || null,
    deploymentUrl: info.deploymentUrl || null,
    productionUrl: info.productionUrl || null,
  });
}
