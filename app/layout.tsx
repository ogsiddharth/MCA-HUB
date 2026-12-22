import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "@/styles/globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MCA Notes Hub — Learn Together. Grow Together.",
    template: "%s | MCA Notes Hub",
  },
  description:
    "Explore free MCA notes, important definitions, previous year papers and exam-oriented study resources in Hinglish and English.",
  keywords: [
    "MCA Notes Hub",
    "MCA notes",
    "MCA 1st semester notes",
    "Hinglish notes",
    "English notes",
    "NMC-101",
    "NMC-102",
    "C programming definitions",
    "free MCA PDFs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
