import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { Providers } from "@/components/layout/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://homeiq.com"),
  title: {
    default: "HomeIQ — Your Housing Finance Intelligence Platform",
    template: "%s | HomeIQ",
  },
  description:
    "Should you buy a home? When? Where? Stop guessing — let math guide your biggest financial decision. Free readiness score, city comparison, and buy vs invest analysis.",
  keywords: [
    "home buying",
    "housing affordability",
    "mortgage calculator",
    "buy vs rent",
    "housing readiness",
    "city comparison",
    "financial planning",
  ],
  authors: [{ name: "HomeIQ" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "HomeIQ",
    title: "HomeIQ — Your Housing Finance Intelligence Platform",
    description:
      "Should you buy a home? When? Where? Stop guessing — let math guide your biggest financial decision.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HomeIQ — Your Housing Finance Intelligence Platform",
    description:
      "Should you buy a home? When? Where? Stop guessing — let math guide your biggest financial decision.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1a2e" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
