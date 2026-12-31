import { Inter } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { TopBar } from "@/components/top-bar";
import { isAuthorized } from "@/entities/session";
import { QueryProvider } from "@/shared/api/browser/query-provider";
import { cn } from "@/shared/shadcn/utils";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "NeuroBrew",
};

export const instant = false;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const authorized = await isAuthorized();

  return (
    <html
      lang="ru"
      className={cn("dark font-sans", inter.variable)}
    >
      <body className="flex min-h-dvh flex-col">
        <QueryProvider>
          <TopBar authorized={authorized} />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
