import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { TopBar } from "@/components/top-bar";
import { AuthProvider, SESSION_HINT_COOKIE } from "@/entities/auth";
import { QueryProvider } from "@/shared/api/query-provider";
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
  const hasSessionPromise = cookies().then((store) => store.has(SESSION_HINT_COOKIE));

  return (
    <html
      lang="ru"
      className={`dark font-sans ${inter.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <QueryProvider>
          <Suspense fallback={null}>
            <AuthProvider hasSessionPromise={hasSessionPromise}>
              <TopBar />
              {children}
            </AuthProvider>
          </Suspense>
        </QueryProvider>
      </body>
    </html>
  );
}
