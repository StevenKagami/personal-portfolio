import type { Metadata, Viewport } from "next";
import { portfolioConfig } from "@/config/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: portfolioConfig.meta.title,
  description: portfolioConfig.meta.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1014" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full m-0 p-0">{children}</body>
    </html>
  );
}
