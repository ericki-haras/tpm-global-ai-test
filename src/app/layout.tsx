import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const hnTelus = localFont({
  src: [
    { path: "./fonts/HNforTELUS.otf", weight: "400", style: "normal" },
    { path: "./fonts/HNforTELUS-Md.otf", weight: "500", style: "normal" },
    { path: "./fonts/HNforTELUS-Bd.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-hn-telus",
  display: "swap",
});

const hnTelusDisplay = localFont({
  src: [
    { path: "./fonts/HNforTELUS-Display.ttf", weight: "400", style: "normal" },
    { path: "./fonts/HNforTELUS-DisplayMd.ttf", weight: "500", style: "normal" },
    { path: "./fonts/HNforTELUS-DisplayBd.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-hn-telus-display",
  display: "swap",
});

const hnTelusMicro = localFont({
  src: [
    { path: "./fonts/HNforTELUS-Micro.ttf", weight: "400", style: "normal" },
    { path: "./fonts/HNforTELUS-MicroMd.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-hn-telus-micro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TPM Global",
  description: "Trade Promotion Management",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${hnTelus.variable} ${hnTelusDisplay.variable} ${hnTelusMicro.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
