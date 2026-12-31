import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { getPortfolioConfig } from "@/lib/envConfig";
import { getDeploymentInfo } from "@/lib/vercelEnv";
import { PreviewBanner } from "@/components/PreviewBanner";
import "./globals.css";

export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = getPortfolioConfig();
  const deploy = getDeploymentInfo();

  return {
    title: deploy.isPreview ? `[Preview] ${site.title}` : site.title,
    description: site.description,
    robots: deploy.isProduction
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const deploy = getDeploymentInfo();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#62c8d4]/30 selection:text-[#f1fbfc]">
        {children}
        <PreviewBanner info={deploy} />
      </body>
    </html>
  );
}
