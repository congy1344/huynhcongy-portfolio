import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CommandPaletteLoader } from "@/components/command-palette-loader";
import { LanguageProvider } from "@/components/language-provider";
import { SkipLink } from "@/components/skip-link";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const ogDescription =
  "Full-stack and frontend engineering portfolio featuring GreyTest, TechNest, JobRadar VN, and NORI & KATO ARCHITECTS.";

export const metadata: Metadata = {
  metadataBase: new URL("https://huynhcongy-portfolio.vercel.app"),
  title: "Huỳnh Công Ý | Software Engineer Portfolio",
  description:
    "Software Engineering graduate building Java Spring Boot backends, TypeScript web apps, AI workflows, and automated test suites.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Huỳnh Công Ý | Software Engineer Portfolio",
    description: ogDescription,
    url: "https://huynhcongy-portfolio.vercel.app",
    siteName: "Huỳnh Công Ý Portfolio",
    type: "website",
    images: [
      {
        url: "/projects/nori-kato-desktop.png",
        width: 1440,
        height: 900,
        alt: "Huỳnh Công Ý — Software and Frontend Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Huỳnh Công Ý | Software Engineer Portfolio",
    description: ogDescription,
    images: ["/projects/nori-kato-desktop.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${mono.variable}`}>
      <body className="min-h-[100dvh] bg-[#0a0c10] text-[#f1f5f9] antialiased">
        <LanguageProvider>
          <SkipLink />
          <CommandPaletteLoader />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
