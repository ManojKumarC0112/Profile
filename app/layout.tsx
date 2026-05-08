import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manoj Kumar C — AI Systems Engineer",
  description:
    "Portfolio of Manoj Kumar C — AI Systems Engineer & Backend Developer building intelligent infrastructure, privacy-first AI systems, and scalable automation platforms.",
  keywords: [
    "AI Systems Engineer",
    "Backend Developer",
    "Machine Learning",
    "RAG Systems",
    "FastAPI",
    "Django",
    "Next.js",
    "Zero-Trust Security",
    "Intelligent Systems",
    "Manoj Kumar C",
  ],
  authors: [{ name: "Manoj Kumar C" }],
  creator: "Manoj Kumar C",
  openGraph: {
    type: "website",
    title: "Manoj Kumar C — AI Systems Engineer",
    description: "Building intelligent infrastructure, privacy-first AI systems, and real-world automation platforms.",
    siteName: "Manoj Kumar C Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manoj Kumar C — AI Systems Engineer",
    description: "Building intelligent infrastructure, privacy-first AI systems, and real-world automation platforms.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="antialiased"
        style={{
          fontFamily: "var(--font-space), var(--font-inter), system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
