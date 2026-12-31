import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Para Barbi, en 2027",
  description: "Una carta de Año Nuevo para Barbi, alguien especial.",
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
