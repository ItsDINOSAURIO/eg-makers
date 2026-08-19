import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Administrador EG Makers",
  description:
    "Panel interno inicial para gestionar productos y cotizaciones de EG Makers.",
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
