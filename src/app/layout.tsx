import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./ui-foundation.css";
import Footer from "@/components/footer";
import SiteHeader from "@/components/site-header";
import MerchPopup from "@/components/shop/merch-popup";
import LoudAnnouncementPopup from "@/components/shop/loud-announcement-popup";
import LoudTeaserPopup from "@/components/shop/loud-teaser-popup";
import KalineEventPopup from "@/components/shop/kaline-event-popup";
import { WinterEffects } from "@/components/winter-effects";
const dmSans = localFont({ src: "../../public/fonts/dm-sans-variable.woff2", variable: "--font-dm-sans", display: "swap", weight: "100 1000" });
const playfairDisplay = localFont({ src: [{ path: "../../public/fonts/playfair-display-regular.ttf", weight: "400" }, { path: "../../public/fonts/playfair-display-medium.ttf", weight: "500" }, { path: "../../public/fonts/playfair-display-semibold.ttf", weight: "600" }], variable: "--font-playfair", display: "swap" });
const yellowtail = localFont({ src: "../../public/fonts/yellowtail.ttf", variable: "--font-yellowtail", display: "swap", weight: "400" });
export const metadata: Metadata = {
  title: "Eni Brand Architect | EBA",
  description: "Strategic communications and brand architecture.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`h-full antialiased ${dmSans.variable} ${playfairDisplay.variable} ${yellowtail.variable}`}
    >
      <body id="site-top" className="min-h-full flex flex-col"><SiteHeader />{children}<Footer /><MerchPopup /><KalineEventPopup /><LoudAnnouncementPopup /><LoudTeaserPopup /><WinterEffects /></body>
    </html>
  );
}




