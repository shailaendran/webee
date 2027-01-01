import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | WEBEE",
    default: "WEBEE — Your Ideas. Our Digital Hive.",
  },
  description: "Premium digital agency specializing in WordPress development, AI-assisted development, and custom web applications.",
  keywords: ["digital agency", "web development", "WordPress", "custom development", "AI development", "WEBEE"],
  authors: [{ name: "WEBEE" }],
  openGraph: {
    title: "WEBEE — Your Ideas. Our Digital Hive.",
    description: "Premium digital agency specializing in WordPress development, AI-assisted development, and custom web applications.",
    type: "website",
    locale: "en_US",
    siteName: "WEBEE",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
