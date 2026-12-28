import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { getPortfolioConfig } from "@/lib/envConfig";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = getPortfolioConfig();
  return {
    title: site.title,
    description: site.description,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-[#62c8d4]/30 selection:text-[#f1fbfc]">
        {children}
      </body>
    </html>
  );
}
