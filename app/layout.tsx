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
  title: "Belyfted Payment",
  description: "an easy to use payment gateway"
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

