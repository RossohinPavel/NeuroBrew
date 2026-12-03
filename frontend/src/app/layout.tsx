import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import { TopBar } from "@/components/top-bar";
import { getPayload } from "@/entities/session";
import { AuthProvider } from "@/entities/session/provider";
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

export default function Layout({ children }: LayoutProps<"/">) {
  const userPromise = cookies().then((cookieStore) => getPayload(cookieStore));

  return (
    <html
      lang="ru"
      className={cn("dark font-sans", "font-sans", inter.variable)}
    >
      <body className="flex min-h-dvh flex-col">
        <AuthProvider userPromise={userPromise}>
          <TopBar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
