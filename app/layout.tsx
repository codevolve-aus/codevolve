import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { isClerkConfigured } from "@/lib/clerk-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codevolve.com.au"),
  title: {
    default: "Codevolve — WhatsApp Automation, AI Agents & Workflows",
    template: "%s · Codevolve",
  },
  description:
    "Codevolve builds WhatsApp automation, AI support agents and connected business workflows. Talk to us about automating orders, appointments and customer support.",
  keywords: [
    "WhatsApp automation",
    "WhatsApp Business Platform",
    "AI support agents",
    "business workflow automation",
    "AI automation Australia",
    "Codevolve",
  ],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  openGraph: {
    title: "Codevolve — Make work flow.",
    description: "WhatsApp automation, AI agents and intelligent workflows for your business.",
    type: "website",
    siteName: "Codevolve",
  },
  twitter: {
    card: "summary_large_image",
    title: "Codevolve — Make work flow.",
    description: "WhatsApp automation, AI agents and intelligent workflows for your business.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* ClerkProvider lives inside <body>, not wrapping <html> — required for
            Cache Components / PPR compatibility (Clerk Core 3). Skipped entirely until Clerk
            is provisioned (no student accounts needed yet) — it throws without real keys. */}
        {isClerkConfigured() ? (
          <ClerkProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </ClerkProvider>
        ) : (
          <TooltipProvider>{children}</TooltipProvider>
        )}
      </body>
    </html>
  );
}
