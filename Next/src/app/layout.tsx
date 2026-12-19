import type { Metadata } from "next";
import appConfig from "../../../spica.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Spica",
    template: "Spica | %s",
  },
  description: "Self hosted messaging client built on top of [matrix]",
  applicationName: "Spica",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Spica",
    description: "Self hosted messaging client built on top of [matrix]",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Spica" }],
  },
  twitter: {
    card: "summary",
    title: "Spica",
    description: "Self hosted messaging client built on top of [matrix]",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
