import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishna Barai — Engineer · Researcher · Builder",
  description:
    "Portfolio of Krishna Barai — Electrical Engineer, Researcher, and Builder working across intelligent systems, scientific computing, embedded systems, and AI.",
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