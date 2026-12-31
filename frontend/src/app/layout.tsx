import { Inter } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/shared/shadcn/utils";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "NeuroBrew",
};

export const instant = false;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={cn("dark font-sans", inter.variable)}
    >
      <body className="flex min-h-dvh flex-col">
        {children}
      </body>
    </html>
  );
}
