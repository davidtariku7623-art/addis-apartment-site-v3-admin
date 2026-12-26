
import LucyIntro from "../components/LucyIntro";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import "./theme.css";
import { siteConfig, whatsappLink, telegramLink } from "../lib/config";

// The site address used for social previews.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const description =
  "Discover accommodation, travel packages and unforgettable experiences in Ethiopia.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.brandName,
    template: `%s | ${siteConfig.brandName}`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: siteConfig.brandName,
    title: siteConfig.brandName,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: siteConfig.brandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.brandName,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LucyIntro />

        <header className="site-header">
          <div className="container bar">
            <Link href="/" className="brand">
              <img
                src="/logo.png.png"
                alt="Lucy Discovery"
                style={{
                  height: "48px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </Link>

            <nav>
              <Link href="/stays">Accommodation</Link>
              <Link href="/experiences">Experiences</Link>
              <Link href="/packages">Travel</Link>
              <Link href="/#about">About</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer" id="contact">
          <div className="container">
            <h2>Talk to us</h2>

            <p>
              Tell us what you are looking for and we will handle the rest,
              including viewings and all communication with the owner.
            </p>

            <div className="actions">
              <a
                className="btn wa"
                href={whatsappLink(
                  "Hello, I would like to know more about your accommodation, experiences and packages."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>

              <a
                className="btn tg"
                href={telegramLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram
              </a>
            </div>

            <p className="muted small">
              Social media: Facebook · Instagram · LinkedIn (links coming soon)
            </p>

            <p className="muted small">
              © 2026 {siteConfig.brandName}. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
