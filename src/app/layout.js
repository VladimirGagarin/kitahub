import { Suspense } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/lib/theme-context";
import { LanguageProvider } from "@/lib/language-context";
import SessionProviders from "@/components/auth/SessionProviders";
import LayoutShell from "@/components/layout/LayoutShell";
import LoadingBar from "@/components/layout/LoadingBar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata = {
  title: "Kitahub | Algorithm Library for Modern Developers",
  description:
    "Discover, explore, and implement 500+ production-ready algorithms with interactive visualizations. Classic CS algorithms and AI-generated innovations by Kitahub.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <SessionProviders>
              <LayoutShell>
                <Suspense>
                  <LoadingBar />
                </Suspense>
                <main className="flex-1">{children}</main>
              </LayoutShell>
            </SessionProviders>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
