export type VercelEnvironment = "production" | "preview" | "development";

export type DeploymentInfo = {
  environment: VercelEnvironment;
  isProduction: boolean;
  isPreview: boolean;
  isDevelopment: boolean;
  branch: string;
  commitSha: string;
  deploymentUrl: string;
  productionUrl: string;
  showBanner: boolean;
  bannerLabel: string;
};

function cleanUrl(raw: string | undefined): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function getDeploymentInfo(): DeploymentInfo {
  const rawEnv = (process.env.VERCEL_ENV || "").trim().toLowerCase();
  const environment: VercelEnvironment =
    rawEnv === "production"
      ? "production"
      : rawEnv === "preview"
        ? "preview"
        : "development";

  const isProduction = environment === "production";
  const isPreview = environment === "preview";
  const isDevelopment = environment === "development";

  const branch = (process.env.VERCEL_GIT_COMMIT_REF || (isDevelopment ? "local" : "")).trim();
  const fullSha = (process.env.VERCEL_GIT_COMMIT_SHA || "").trim();
  const commitSha = fullSha ? fullSha.slice(0, 7) : "";

  const deploymentUrl = cleanUrl(process.env.VERCEL_URL);
  const productionUrl = cleanUrl(
    process.env.PRODUCTION_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL,
  );

  const override = (process.env.SHOW_PREVIEW_BANNER || "").trim().toLowerCase();
  const showBanner =
    override === "true" || override === "1" || override === "yes"
      ? true
      : override === "false" || override === "0" || override === "no"
        ? false
        : isPreview;

  const bannerLabel = (process.env.PREVIEW_LABEL || "PRE-PROD").trim() || "PRE-PROD";

  return {
    environment,
    isProduction,
    isPreview,
    isDevelopment,
    branch,
    commitSha,
    deploymentUrl,
    productionUrl,
    showBanner,
    bannerLabel,
  };
}
