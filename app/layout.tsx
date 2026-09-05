import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lifetap.ph"),
  title: {
    default: "LifeTap — Tap. Save. Live.",
    template: "%s — LifeTap",
  },
  description:
    "LifeTap is a hybrid NFC-based medical identification system designed to make important medical information accessible when it matters.",
  openGraph: {
    title: "LifeTap — NFC Medical ID",
    description: "Tap. Save. Live. A medical ID that works when seconds matter.",
    type: "website",
  },
  icons: {
    icon: "/logo/lifetap-logo.png",
    apple: "/logo/lifetap-logo.png",
  },
};

export const viewport = {
  themeColor: "#0a2a26",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-PH" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased bg-ink text-mint overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
