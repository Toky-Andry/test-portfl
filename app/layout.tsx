import type { Metadata } from "next";
import "./globals.css";
import "./kimi-overrides.css";

export const metadata: Metadata = {
  title: "Tokiniaina — Portfolio",
  description: "Portfolio personnel de Tokiniaina.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
