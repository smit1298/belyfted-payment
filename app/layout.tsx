import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "../styles/globals.css";
import AppThemeProvider from "./appThemeProvider";
import ThemeToggle from "@/components/ui/ToggleTheme";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat"
});


export const metadata: Metadata = {
  metadataBase: new URL("https://belyfted.com"),
  title: {
    default: "Belyfted Pay",
    template: "%s | Belyfted Pay"
  },
  description: "A fast, seamless and secure digital payment experience.",
  keywords: [
    "Belyfted Pay",
    "Payment Gateway",
    "Nigeria Fintech",
    "Secure Payments",
    "Online Transfer",
    "Checkout API"
  ],

  openGraph: {
    type: "website",
    url: "https://belyfted.com",
    title: "Belyfted Pay",
    description: "Seamless payments — transfers, cards & online checkout.",
    siteName: "Belyfted Pay",
    images: ["/og-banner.png"]
  },

  twitter: {
    card: "summary_large_image",
    title: "Belyfted Pay",
    description: "Experience modern digital payments with ease.",
    images: ["/og-banner.png"]
  },

  alternates: {
    canonical: "https://belyfted.com"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable}`}>
      <body className="antialiased bg-white text-gray-900 dark:bg-slate-900 dark:text-gray-100 transition-colors">
        <AppThemeProvider>
          <header className="w-full flex justify-end p-4">
            <ThemeToggle />
          </header>
          {children}
        </AppThemeProvider>
      </body>
    </html>
  );
}

