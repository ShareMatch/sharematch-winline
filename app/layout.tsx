import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShareMatch \u00d7 Winline \u2014 Private Partnership",
  description:
    "A strategic partnership opportunity in the world's only Shariah-compliant tokenised asset marketplace, built on Solana.",
  openGraph: {
    title: "ShareMatch \u00d7 Winline \u2014 Private Partnership",
    description:
      "A strategic partnership opportunity in the world's only Shariah-compliant tokenised asset marketplace, built on Solana.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
