import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Button } from "@/components/ui/button";
import { Building2, MessageCircle, Share2, Mail } from "lucide-react";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Property Platform | Revolutionizing Real Estate",
  description: "The next generation platform for managing, investing, and exploring real estate properties globally.",
  openGraph: {
    title: "Property Platform",
    description: "The next generation platform for managing, investing, and exploring real estate properties globally.",
    type: "website",
  },
};

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-between px-6 bg-white/80 backdrop-blur-md border-b border-zinc-200 dark:bg-black/80 dark:border-zinc-800">
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Building2 size={24} />
        </div>
        <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">PropertyPlatform</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link>
        <Link href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</Link>
        <Link href="#docs" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Docs</Link>
        <Link href="#ui-library" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">UI Library</Link>
        <Link href="#roadmap" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Roadmap</Link>
        <Link href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" className="hidden sm:inline-flex">Login</Button>
        <Button>Sign Up</Button>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black py-12 px-6">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Building2 size={24} className="text-indigo-600" />
          <span className="font-bold text-zinc-900 dark:text-zinc-50">PropertyPlatform</span>
        </div>
        <div className="flex gap-6 text-sm text-zinc-500 dark:text-zinc-400">
          <Link href="#docs" className="hover:text-indigo-600 dark:hover:text-indigo-400">Docs</Link>
          <Link href="#roadmap" className="hover:text-indigo-600 dark:hover:text-indigo-400">Roadmap</Link>
          <Link href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400">Contact</Link>
        </div>
        <div className="flex gap-4 text-zinc-400">
          <a href="#" className="hover:text-indigo-600 transition-colors"><MessageCircle size={20} /></a>
          <a href="#" className="hover:text-indigo-600 transition-colors"><Share2 size={20} /></a>
          <a href="#" className="hover:text-indigo-600 transition-colors"><Mail size={20} /></a>
        </div>
      </div>
      <div className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-500">
        &copy; {new Date().getFullYear()} Property Platform. All rights reserved. v1.0.0
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col pt-20 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
