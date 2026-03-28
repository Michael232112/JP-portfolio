import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "John Paul Gonzales | AI Video Editor — Ad Creative, AI UGC, VSLs",
  description:
    "AI-Powered Ad Creative for Ecommerce | AI UGC | VSLs | Short-Form Video | Performance Creative. 80% faster turnaround. High-converting Meta & YouTube ads.",
  openGraph: {
    title: "John Paul Gonzales | AI Video Editor",
    description: "Performance-driven ad creative that scales. AI UGC, VSLs, and short-form video.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} antialiased`}>
      <body className="min-h-screen bg-black text-white font-[family-name:var(--font-space-grotesk)]">
        {children}
      </body>
    </html>
  );
}
