import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://authlint.dev"),
  title: { default: "AuthLint — The ESLint for identity.", template: "%s — AuthLint" },
  description: "Catch identity mistakes before production. AuthLint validates JWT security policies locally and in CI.",
  applicationName: "AuthLint",
  keywords: ["JWT", "authentication", "identity", "security", "CLI", "Go", "CI"],
  openGraph: { type: "website", url: "https://authlint.dev", siteName: "AuthLint", title: "AuthLint — The ESLint for identity.", description: "Catch identity mistakes before production." },
  twitter: { card: "summary_large_image", title: "AuthLint — The ESLint for identity.", description: "Catch identity mistakes before production." },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geist.variable} ${geistMono.variable} noise`}><Nav /><main>{children}</main><Footer /></body></html>;
}
