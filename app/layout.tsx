import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Client Acquisition Health Score™ | ARO Effect Marketing",
  description:
    "Discover where qualified prospects may be lost between marketing, intake, follow-up, and signed cases. Complete the free Client Acquisition Health Score™ assessment.",
  icons: {
    icon: "/aroeffectlogo.png",
    shortcut: "/aroeffectlogo.png",
    apple: "/aroeffectlogo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${fraunces.variable} ${inter.variable} ${mono.variable} font-body bg-ink text-paper antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}