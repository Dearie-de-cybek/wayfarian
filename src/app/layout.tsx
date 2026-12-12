import type { Metadata, Viewport } from "next";
import { Overpass, Overpass_Mono } from "next/font/google";
import "./globals.css";

const overpass = Overpass({ variable: "--font-overpass", subsets: ["latin"] });
const overpassMono = Overpass_Mono({ variable: "--font-overpass-mono", subsets: ["latin"] });

const title = "Wayfarian: the ride tracker for solo and group journeys";
const description =
  "Track route, speed and distance, keep geotagged ride photos, ride with your crew on one live map and climb the leaderboards. Free on iOS and Android.";

export const metadata: Metadata = {
  metadataBase: new URL("https://wayfarian.com"),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/", siteName: "Wayfarian" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#f4a524" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${overpass.variable} ${overpassMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
