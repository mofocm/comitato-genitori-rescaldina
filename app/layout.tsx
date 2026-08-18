import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Comitato Genitori Rescaldina",
  description:
    "Il coordinamento tra le famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
