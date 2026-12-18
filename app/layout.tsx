import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CommandPalette } from "@/components/command-palette";
import { LanguageProvider } from "@/components/language-provider";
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

export const metadata: Metadata = {
  title: "Huỳnh Công Ý | Software Engineer Portfolio",
  description:
    "Software Engineering graduate building Java Spring Boot backends, TypeScript web apps, AI workflows, and automated test suites.",
  openGraph: {
    title: "Huỳnh Công Ý | Software Engineer Portfolio",
    description:
      "Full-stack engineering and QA portfolio featuring GreyTest, TechNest, and JobRadar VN.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${mono.variable}`}>
      <body className="min-h-[100dvh] bg-[#0a0c10] text-[#f1f5f9] antialiased">
        <LanguageProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <CommandPalette />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
