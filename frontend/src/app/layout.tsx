import { Inter } from "next/font/google";
import { TopBar } from "@/components/top-bar";
import { QueryProvider } from "@/shared/api/browser/query-provider";
import { cn } from "@/shared/shadcn/utils";
import type { Metadata } from "next";
import "./globals.css";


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
        <QueryProvider>
          <TopBar />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
