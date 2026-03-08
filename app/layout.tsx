import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import "highlight.js/styles/github-dark.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DevBlog - Modern Next.js Markdown Blog",
    template: "%s | DevBlog"
  },
  description: "A beautiful static blog built with Next.js and Markdown, featuring premium design and performance.",
  keywords: ["Next.js", "React", "Markdown", "Blog", "Web Development"],
  authors: [{ name: "DevBlog Team" }],
  creator: "DevBlog Team",
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://devblog-example.com',
    siteName: 'DevBlog',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@devblog',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
