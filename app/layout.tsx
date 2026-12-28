import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://authlint.dev"),
  title: { default: "AuthLint | JWT, OAuth & OIDC security linting for CI", template: "%s — AuthLint" },
  description: "AuthLint is an open-source, framework-agnostic identity security CLI for validating JWTs and linting OAuth, OIDC, authorization, and session policies in local development and CI.",
  applicationName: "AuthLint",
  alternates: { canonical: "https://authlint.dev", types: { "application/rss+xml": "https://authlint.dev/blog/feed.xml" } },
  keywords: ["JWT validation", "JWT security", "OAuth security", "OIDC", "identity security", "authentication security", "CI security", "Go CLI"],
  openGraph: { type: "website", url: "https://authlint.dev", siteName: "AuthLint", title: "AuthLint | Identity security linting for CI", description: "Find JWT, OAuth, OIDC, authorization, and session security mistakes before production.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "AuthLint identity security linting" }] },
  twitter: { card: "summary_large_image", title: "AuthLint | Identity security linting for CI", description: "Find identity security mistakes before production.", images: ["/opengraph-image"] },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": "https://authlint.dev/#organization", name: "AuthLint", url: "https://authlint.dev", logo: "https://authlint.dev/icon.svg", sameAs: ["https://github.com/authlint/authlint"] },
    { "@type": "WebSite", "@id": "https://authlint.dev/#website", url: "https://authlint.dev", name: "AuthLint", description: "Open-source identity security linting for developers and CI.", publisher: { "@id": "https://authlint.dev/#organization" } },
    { "@type": "SoftwareApplication", "@id": "https://authlint.dev/#software", name: "AuthLint", applicationCategory: "DeveloperApplication", operatingSystem: "Linux, macOS, Windows", softwareVersion: "0.9.5", license: "https://opensource.org/licenses/MIT", url: "https://authlint.dev", downloadUrl: "https://github.com/authlint/authlint/releases", codeRepository: "https://github.com/authlint/authlint", publisher: { "@id": "https://authlint.dev/#organization" }, description: "Framework-agnostic identity security CLI for JWT, OAuth, OIDC, authorization, and session policy checks." }
  ] };
  return <html lang="en"><body className={`${geist.variable} ${geistMono.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /><Nav /><main>{children}</main><Footer /></body></html>;
}
