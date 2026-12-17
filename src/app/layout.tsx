import type { Metadata } from "next";
import { Space_Grotesk, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Indrajit Naskar // 3D Spatial Full-Stack Portfolio",
  description:
    "Interactive 3D Gen-Z portfolio of Indrajit Naskar — Full-Stack Web Developer, AI Builder & SEO Architect crafting Next.js, MERN, and Three.js experiences.",
  keywords: [
    "Indrajit Naskar",
    "indrajit447",
    "Full Stack Developer",
    "Next.js Portfolio",
    "Three.js 3D Portfolio",
    "MERN Stack",
    "Kolkata Developer",
  ],
  openGraph: {
    title: "Indrajit Naskar // 3D Spatial Portfolio",
    description:
      "Decrypt the 3D spatial experience of Indrajit Naskar — Full-Stack Engineer, AI & Motion UI Builder.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${syne.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#06060b] text-slate-100 antialiased selection:bg-[#bef264] selection:text-[#06060b]">
        {children}
      </body>
    </html>
  );
}
