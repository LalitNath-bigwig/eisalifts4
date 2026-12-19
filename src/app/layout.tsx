import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EISA Lifts | Passenger, Home, Hospital & Goods Lifts in India",
  description:
    "EISA Lifts designs, manufactures and installs passenger, home, hospital, MRL and goods lifts in Noida, India. IS and EN81 safety, VVVF drives and single-wire technology.",
  icons: { icon: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
