import { Inter } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "NeuroBrew",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`dark font-sans ${inter.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        {children}
      </body>
    </html>
  );
}
