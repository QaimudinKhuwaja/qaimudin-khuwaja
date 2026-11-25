import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Chatbot from "./Components/Chatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qaimudin-khuwaja.vercel.app"),
  title: "Qaimudin Khuwaja | Full Stack & Agentic AI Developer",
  description: "Full Stack & Agentic AI Developer specializing in Next.js, FastAPI, PostgreSQL, and OpenAI Agents SDK. Building intelligent web applications and AI automation solutions.",
  keywords: ["Full Stack Developer", "Agentic AI", "Next.js", "FastAPI", "PostgreSQL", "OpenAI Agents SDK", "Web Development", "AI Automation"],
  authors: [{ name: "Qaimudin Khuwaja" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://qaimudin-khuwaja.vercel.app",
    title: "Qaimudin Khuwaja | Full Stack & Agentic AI Developer",
    description: "Full Stack & Agentic AI Developer specializing in Next.js, FastAPI, PostgreSQL, and OpenAI Agents SDK.",
    siteName: "Qaimudin Khuwaja Portfolio",
    images: [
      {
        url: "/qaimudin-khuwaja-og.png",
        width: 1200,
        height: 630,
        alt: "Qaimudin Khuwaja - Full Stack & Agentic AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qaimudin Khuwaja | Full Stack & Agentic AI Developer",
    description: "Full Stack & Agentic AI Developer specializing in Next.js, FastAPI, PostgreSQL, and OpenAI Agents SDK.",
    images: ["/qaimudin-khuwaja-og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <Navbar />
        <Chatbot />
        {children}
        <Footer />
      </body>
    </html>
  );
}
