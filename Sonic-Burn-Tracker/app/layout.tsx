import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.REPLIT_DEPLOYMENT_URL
      ? `https://${process.env.REPLIT_DEPLOYMENT_URL}`
      : process.env.REPLIT_DEV_DOMAIN
        ? `https://${process.env.REPLIT_DEV_DOMAIN}`
        : "http://localhost:5000",
  ),
  title: "S Burn Tracker",
  description:
    "Real-time tracking of S token programmatic and manual burn events on the Sonic network.",
  icons: {
    icon: [
      { url: "/favicon-light.svg", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
  openGraph: {
    title: "S Burn Tracker",
    description:
      "Real-time tracking of S token programmatic and manual burn events on the Sonic network.",
    siteName: "S Burn Tracker",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "S Burn Tracker — live odometer showing total S tokens burned",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "S Burn Tracker",
    description:
      "Real-time tracking of S token programmatic and manual burn events on the Sonic network.",
    images: ["/og-image.jpg"],
  },
  other: {
    "theme-color": "#141416",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${urbanist.className} antialiased bg-[#141416] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
