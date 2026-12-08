import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./fantasy.css";

export const metadata: Metadata = {
  title: "Sonu Kushwah Portfolio",
  description:
    "Sonu Kushwah, frontend developer in Jaipur. React, Next.js and TypeScript products, case studies, process and contact.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
