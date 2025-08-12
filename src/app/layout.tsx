import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Property Insights (Mock)",
  description: "Colourful demo using mock real estate data."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}