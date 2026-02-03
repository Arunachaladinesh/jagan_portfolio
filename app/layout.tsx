import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Jagan | Creative Developer",
  description:
    "Creative Developer crafting digital experiences that bridge design and engineering. Specializing in modern web technologies and immersive interactions.",
  keywords: [
    "Creative Developer",
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Jagan" }],
  openGraph: {
    title: "Jagan | Creative Developer",
    description:
      "Crafting digital experiences that bridge design and engineering",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
