import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Con amor de Maxi para Barbi",
  description: "Fuiste lo mejor de mi 2026 y te quiero en mi 2027.",
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Con amor de Maxi para Barbi",
    description: "Fuiste lo mejor de mi 2026 y te quiero en mi 2027.",
    siteName: "Para Barbi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Con amor de Maxi para Barbi",
    description: "Fuiste lo mejor de mi 2026 y te quiero en mi 2027.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
