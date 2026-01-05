import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mom's Place Pre-Playschool | Best Preschool in Pallikaranai, Chennai",
  description: "Mom's Place Pre-Playschool in Pallikaranai, Chennai offers quality early childhood education with Montessori methods, daycare services, and nurturing environment for children aged 1.5-5 years.",
  keywords: "preschool Chennai, playschool Pallikaranai, Montessori school, daycare Chennai, kindergarten, nursery school, early childhood education",
  authors: [{ name: "Mom's Place Pre-Playschool" }],
  openGraph: {
    title: "Mom's Place Pre-Playschool | Best Preschool in Pallikaranai, Chennai",
    description: "Quality early childhood education with Montessori methods in a nurturing environment",
    url: "https://momsplacepreschool.com",
    siteName: "Mom's Place Pre-Playschool",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mom's Place Pre-Playschool",
    description: "Quality early childhood education in Pallikaranai, Chennai",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
