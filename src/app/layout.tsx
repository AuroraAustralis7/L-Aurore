import type { Metadata } from "next";
import { Playfair, Playfair_Display } from "next/font/google";
import "./globals.css";

import Navbar from "../components/Navbar";

const playFair = Playfair({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "L'Aurore",
  description: "by yours truly",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      <html
        lang="en"
        className={`${playFair.variable} ${playfairDisplay.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">{children}</body>
      </html>
    </>
  );
}
