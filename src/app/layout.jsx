import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Muzamil Shiraz - Portfolio",
  description: "Frontend Developer & UI Engineer",
  metadataBase: new URL("https://muzamil.example.com"),
  openGraph: {
    title: "Muzamil Shiraz - Portfolio",
    description: "Frontend Developer & UI Engineer",
    url: "https://muzamil.example.com",
    siteName: "Muzamil Shiraz",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Muzamil Shiraz - Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muzamil Shiraz - Portfolio",
    description: "Frontend Developer & UI Engineer",
    images: ["/og-image.svg"],
    creator: "@muzamil_sh74488",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#f59e0b" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Skip link for keyboard users */}
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
