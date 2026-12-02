import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Zamokuhle Masondo — Software Engineer & AI Engineer",
    template: "%s · Zamokuhle Masondo",
  },
  description:
    "Interactive portfolio of Zamokuhle Masondo — Software Engineer, AI Engineer and Python Developer. Explore projects, experience, skills, resume and contact details.",
  applicationName: "Zamokuhle Masondo",
  authors: [{ name: "Zamokuhle Masondo" }],
  creator: "Zamokuhle Masondo",
  keywords: [
    "Zamokuhle Masondo",
    "Software Engineer",
    "AI Engineer",
    "Python Developer",
    "LLM Engineer",
    "Backend Engineer",
  ],
  appleWebApp: {
    capable: true,
    title: "Zamokuhle",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    title: "Zamokuhle Masondo — Software Engineer & AI Engineer",
    description:
      "Backend systems, AI applications and practical software. Explore projects, experience, skills and resume.",
    type: "website",
    siteName: "Zamokuhle Masondo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zamokuhle Masondo — Software Engineer & AI Engineer",
    description:
      "Backend systems, AI applications and practical software. Explore projects, experience, skills and resume.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070a10",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-dvh bg-[#050507] text-white antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
