import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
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

export const viewport: Viewport = { themeColor: "#ffd21f" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
