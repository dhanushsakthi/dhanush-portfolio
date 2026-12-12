import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Geist is the font family that ships with Next.js — clean and professional.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// SEO metadata: this is what Google and link previews show.
// Keep the title developer-first — no film/director wording here.
export const metadata: Metadata = {
  title: "Dhanush S — Full-Stack Web Developer",
  description:
    "Portfolio of Dhanush S, Full-Stack Web Developer from Tamil Nadu. CMS and e-commerce platforms for 12+ real-world clients, plus AI and machine learning. Python, Java, SQL, PHP, React & Next.js.",
  keywords: [
    "Dhanush S",
    "Full-Stack Web Developer",
    "Web Developer",
    "CMS Development",
    "E-commerce Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Python",
    "Java",
    "SQL",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Dhanush S" }],
  openGraph: {
    title: "Dhanush S — Full-Stack Web Developer",
    description:
      "Full-Stack Web Developer building CMS and e-commerce platforms for 12+ real-world clients. Strong in Python, Java, SQL, API integration, databases, and machine learning.",
    type: "website",
    url: "https://dhanushportfolio-lemon.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      <body className="min-h-screen bg-white font-sans text-slate-700">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
