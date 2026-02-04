import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Jagan | Visual Storyteller",
  description:
    "Professional Photographer and Junior Filmmaker capturing moments and crafting visual stories. Specializing in portrait photography, short films, and cinematic narratives.",
  keywords: [
    "Photographer",
    "Filmmaker",
    "Portrait Photography",
    "Short Films",
    "Visual Storytelling",
    "Cinematography",
    "India",
  ],
  authors: [{ name: "Jagan" }],
  openGraph: {
    title: "Jagan | Visual Storyteller",
    description: "Professional Photography • Short Films & Visual Narrative",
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
