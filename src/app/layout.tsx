import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "NEXUS",
  description: "NEXUS — Identité numérique et CV professionnel",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
