import { PortfolioShell } from "@/components/PortfolioShell";
import { getPortfolioConfig } from "@/lib/envConfig";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const config = getPortfolioConfig();
  return <PortfolioShell config={config} />;
}
