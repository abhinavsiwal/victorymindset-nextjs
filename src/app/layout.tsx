import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google"; // Using Sora for Headings, Inter for Body
import "./globals.css";
import Header from "@/components/Header";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Victory Mindset | Hypnotherapy & Resilience Coaching",
    template: "%s | Victory Mindset"
  },
  description: "Premier hypnotherapy and resilience training for high-performers. Break free from stress, anxiety, and trauma with veteran-led subconscious reprogramming strategies.",
  keywords: ["hypnotherapy", "resilience coaching", "mental performance", "anxiety relief", "subconscious reprogramming", "veteran owned", "Cincinnati", "remote coaching"],
  authors: [{ name: "Anthony", url: "https://victorymindset.com" }],
  creator: "Victory Mindset",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://victorymindset.com",
    title: "Victory Mindset | Hypnotherapy & Resilience Coaching",
    description: "Unlock your potential with veteran-led hypnotherapy and resilience coaching. overcome anxiety and reclaim your life.",
    siteName: "Victory Mindset",
    images: [
      {
        url: "/logo.avif",
        width: 800,
        height: 600,
        alt: "Victory Mindset Logo",
      },
    ],
  },
  icons: {
    icon: "/logo.avif",
    shortcut: "/logo.avif",
    apple: "/logo.avif",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${inter.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
