import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/section/Navbar";

export const metadata: Metadata = {
  title: "My Store",
  description: "Buy cool products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
