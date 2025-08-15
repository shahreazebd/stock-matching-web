import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import type React from "react";
import { Toaster } from "sonner";
import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { RQProvider } from "@/components/providers/rq-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TailwindIndicator } from "@/components/tailwind-indicator";
import { fontClasses } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Product Check",
    template: `%s | Product Check`,
  },
  description: "Check your product information",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cn("min-h-screen font-sans antialiased", fontClasses)}>
      <head />
      <body className={cn("min-h-screen bg-background font-sans antialiased")}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <RQProvider>
            <div className="relative flex min-h-screen flex-col">
              <NextTopLoader showSpinner={false} showAtBottom={false} color="#6F6AF8" />
              <Navigation />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster />
            <TailwindIndicator />
          </RQProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
