import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProposalesAI - Crea propuestas en 2 minutos",
  description: "Herramienta para crear propuestas profesionales sin código",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
