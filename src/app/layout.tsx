import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./ui-foundation.css";
import Footer from "@/components/footer";
import SiteHeader from "@/components/site-header";
import { SiteExtras } from "@/components/site-extras";
import { CHRISTMAS_DECORATIONS_ENABLED } from "@/lib/christmas-config";
const dmSans = localFont({ src: "../../public/fonts/dm-sans-variable.woff2", variable: "--font-dm-sans", display: "swap", weight: "100 1000" });
const playfairDisplay = localFont({ src: [{ path: "../../public/fonts/playfair-display-regular.woff2", weight: "400" }, { path: "../../public/fonts/playfair-display-medium.woff2", weight: "500" }, { path: "../../public/fonts/playfair-display-semibold.woff2", weight: "600" }], variable: "--font-playfair", display: "swap" });
const yellowtail = localFont({ src: "../../public/fonts/yellowtail.woff2", variable: "--font-yellowtail", display: "swap", weight: "400", preload: false });
export const metadata: Metadata = {
  title: "Eni Brand Architect | EBA",
  description: "Strategic communications and brand architecture.",
  icons: CHRISTMAS_DECORATIONS_ENABLED
    ? {
        icon: [
          { url: "/favicons/eba-icon-christmas-16.png", sizes: "16x16", type: "image/png" },
          { url: "/favicons/eba-icon-christmas-32.png", sizes: "32x32", type: "image/png" },
          { url: "/favicons/eba-icon-christmas-48.png", sizes: "48x48", type: "image/png" },
        ],
        shortcut: "/favicons/eba-favicon-christmas.ico",
      }
    : {
        icon: [{ url: "/favicons/eba-icon-original.png", sizes: "512x512", type: "image/png" }],
        shortcut: "/favicons/eba-favicon-original.ico",
      },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`h-full antialiased ${dmSans.variable} ${playfairDisplay.variable} ${yellowtail.variable}`}
    >
      <body id="site-top" className="min-h-full flex flex-col"><SiteHeader />{children}<Footer /><SiteExtras /></body>
    </html>
  );
}




