import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quarto",
  description: "A 2-player Quarto board game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
