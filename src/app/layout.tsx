import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PNG National Identity System",
  description: "Papua New Guinea National Identity & Civil Registry Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
