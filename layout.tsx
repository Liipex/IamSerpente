import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iamSERPENTE — Astrologia, ciclos e autoconhecimento",
  description: "Explore seu mapa astral, ciclos numerológicos e os símbolos do Tarot.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
