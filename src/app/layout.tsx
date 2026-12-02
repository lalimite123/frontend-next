import type { Metadata } from "next";
import "./globals.css";
import "./desk.css";

export const metadata: Metadata = {
  title: "DjanguiCore — Gestion des stocks",
  description:
    "Plateforme de gestion des stocks avicoles : lots, collectes d'oeufs, aliments, ventes et analyses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className="h-full antialiased"
    >
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
