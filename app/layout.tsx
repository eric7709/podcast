import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/shared/providers/QueryProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Lumina Trade | Structured Investment & Portfolio Platform",
  description:
    "Lumina Trade delivers clear investment plan terms, defined maturity timelines, transparent transfer records, and real-time portfolio tracking.",
  keywords: [
    "Lumina Trade",
    "investment plans",
    "portfolio management",
    "crypto and equities",
    "structured ROI",
    "trading platform",
  ],
  authors: [{ name: "Lumina Trade" }],
  openGraph: {
    title: "Lumina Trade | Build a Portfolio You Can Actually Understand",
    description:
      "Simple plan terms, clear timelines, and a transparent transaction flow designed to remove friction.",
    siteName: "Lumina Trade",
    type: "website",
    images: [
      {
        url: "/og-lumina.png",
        alt: "Lumina Trade Market & Portfolio Overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina Trade | Build a Portfolio You Can Actually Understand",
    description:
      "Simple plan terms, clear timelines, and a transparent transaction flow designed to remove friction.",
    images: ["/og-lumina.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body
        className={`${poppins.className} min-h-full flex flex-col bg-[#F1F5F9] text-slate-700`}
      >
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
