import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "CaseWatch — Never Miss a Hearing Date Again",
  description: "India has 50.6 million pending court cases. CaseWatch helps small lawyers and everyday litigants track hearing dates, get document checklists, and see what happened in court — even when they weren't there.",
  openGraph: {
    title: "CaseWatch — Never Miss a Hearing Date Again",
    description: "Track hearing dates. Know your documents. See what happened in court. Built for the lawyers and litigants India's system forgot.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-black text-white antialiased min-h-screen flex flex-col justify-between">
        <Navbar />
        {/* Padding top 64px to clear navigation height */}
        <div className="flex-grow pt-16">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
