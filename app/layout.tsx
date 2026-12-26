import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = "https://kumail.is-a.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  title: "Kumail Raza | Senior AI Engineer",
  description:
    "Senior AI engineer with 7 years of building software products. I take AI agents from demo to dependable product: tested before launch, safe, and affordable to run. Open to remote roles.",
  keywords: [
    "Kumail Raza",
    "Senior AI Engineer",
    "AI Engineer",
    "LLM agents",
    "LLM evaluation",
    "AG2",
    "LangGraph",
    "AWS Bedrock",
    "Full-stack",
    "Next.js",
    "Python",
    "Remote",
  ],
  authors: [{ name: "Kumail Raza" }],
  openGraph: {
    title: "Kumail Raza | Senior AI Engineer",
    description:
      "Senior AI Engineer · AI agents and the systems that make them reliable. Open to remote roles.",
    url: SITE,
    siteName: "Kumail Raza",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kumail Raza | Senior AI Engineer",
    description: "Senior AI Engineer · AI agents and the systems that make them reliable.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
