import type { Metadata } from "next";

import "@/styles/globals.css";

import { RootProvider } from "@/providers";

import { cn } from "@/lib/utils";
import { fonts } from "@/configs/fonts";
import { siteConfig } from "@/configs/site-config";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("antialiased", fonts)}>
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
