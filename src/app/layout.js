import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/lib/theme-context";
import { LanguageProvider } from "@/lib/language-context";
import Navbar from "@/components/layout/Navbar";
import LoadingBar from "@/components/layout/LoadingBar";
import Footer from "@/components/layout/Footer";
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
            <Navbar />
            <LoadingBar />
            <main className="flex-1">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
