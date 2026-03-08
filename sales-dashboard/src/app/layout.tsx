import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Springer Capital — Sales Dashboard",
  description: "Annual sales performance dashboard for 2022–2024",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
