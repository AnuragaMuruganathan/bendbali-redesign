import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  style: ["normal"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bendbali.com"),
  title: "Bend Bali | Assisted Stretching & Movement Studio",
  description:
    "One-on-one assisted stretching, yoga and mobility classes in Pererenan, Bali. Move better, release tension and feel lighter with Bend Stretch Studio.",
  icons: { icon: "/images/favicon-64.png" },
  openGraph: {
    title: "Bend Bali | Stretch Studio",
    description: "Less tension. More living. Assisted stretching in Pererenan, Bali.",
    images: ["/images/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F1F1ED",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
