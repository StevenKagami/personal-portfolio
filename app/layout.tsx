import type { Metadata } from "next";
import { portfolioConfig } from "@/config/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: portfolioConfig.meta.title,
  description: portfolioConfig.meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full m-0 p-0">{children}</body>
    </html>
  );
}
