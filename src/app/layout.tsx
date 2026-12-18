import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.websiteUrl),
  title: {
    default: "HireAI by Rooman — AI Recruitment Platform",
    template: "%s | HireAI by Rooman",
  },
  description:
    "Simplify recruitment with AI-powered interviews, online assessments, live proctoring and structured candidate evaluation by Rooman Technologies.",
  icons: {
    icon: "/brand/Rooman_Shield_Icon_192px.png",
    apple: "/brand/Rooman_Shield_Icon_180px.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.brand.websiteUrl,
    siteName: "HireAI by Rooman",
    title: "HireAI by Rooman — AI Recruitment Platform",
    description:
      "AI-powered interviews, online assessments, live proctoring and structured candidate evaluation by Rooman Technologies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HireAI by Rooman — AI Recruitment Platform",
    description:
      "Simplify recruitment with AI-powered interviews, online assessments, live proctoring and structured candidate evaluation.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#444748]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#1A1C1E] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FBF8E9]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
