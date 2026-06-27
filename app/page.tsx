"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, ShieldCheck, Zap, Database, Server, Smartphone, Globe, Lock, Code } from "lucide-react";
import { useEffect } from "react";

export default function Home() {
  // Dummy Event Tracking Analytics
  useEffect(() => {
    console.log("[Analytics] Page Loaded: Home Page");
    
    const handleScroll = () => {
      if (window.scrollY > 500) {
        console.log("[Analytics] Scroll Depth: Reached 500px");
        window.removeEventListener("scroll", handleScroll);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCtaClick = () => {
    console.log("[Analytics] CTA Clicked: Get Started");
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Property Platform",
    "url": "https://propertyplatform.com/",
    "description": "The next generation platform for managing, investing, and exploring real estate properties globally."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center justify-center pt-16">
        {/* Background Image / Video from Cloudflare R2 placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/20 to-black/80 z-10 dark:from-indigo-900/40 dark:to-black" />
          <Image 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2075"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="container relative z-20 mx-auto px-6 text-center flex flex-col items-center">
          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-white backdrop-blur-md mb-8">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2"></span>
            v2.0 Architecture Now Live
          </div>
          <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-white sm:text-7xl mb-6 leading-tight drop-shadow-xl">
            The Next Generation <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Property Platform
            </span>
          </h1>
          <p className="max-w-2xl text-lg text-zinc-300 mb-10 text-shadow-sm font-medium">
            Manage, invest, and scale your real estate portfolio with enterprise-grade infrastructure. Built for modern teams who demand security, speed, and beautiful design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={handleCtaClick} className="group">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/30 backdrop-blur-md">
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Executive Summary Block */}
      <section className="py-24 bg-zinc-50 dark:bg-zinc-950">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Platform Vision</h2>
            <div className="h-1 w-20 bg-indigo-600 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
              We provide a seamless, secure, and scalable infrastructure to democratize real estate data. 
              Our value proposition lies in connecting robust backend architecture with an unparalleled 
              user experience, allowing you to focus on growth while we handle the complexity.
            </p>
          </div>
        </div>
      </section>

      {/* Architecture Snapshot */}
      <section id="features" className="py-24 bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Architecture Snapshot</h2>
            <p className="text-zinc-600 dark:text-zinc-400">High-performance flow from database to frontend client.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 relative">
            {/* Connection Lines for Desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500/0 via-indigo-500/30 to-indigo-500/0 -translate-y-1/2 z-0"></div>
            
            <Card className="relative z-10 flex flex-col items-center text-center p-8 bg-zinc-50 dark:bg-zinc-950">
              <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 dark:bg-blue-900/30 dark:text-blue-400">
                <Database size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Global Data Store</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Distributed PostgreSQL with Prisma ORM for type-safe queries and ACID compliance.</p>
            </Card>

            <Card className="relative z-10 flex flex-col items-center text-center p-8 border-indigo-200 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-950/20">
              <div className="h-16 w-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 dark:bg-indigo-900/30 dark:text-indigo-400">
                <Server size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Next.js API & Server</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Server Actions & API Routes providing scalable business logic and secure data fetching.</p>
            </Card>

            <Card className="relative z-10 flex flex-col items-center text-center p-8 bg-zinc-50 dark:bg-zinc-950">
              <div className="h-16 w-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 dark:bg-purple-900/30 dark:text-purple-400">
                <Smartphone size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">React Client</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Responsive UI with TailwindCSS and shared component library for a pristine experience.</p>
            </Card>
          </div>
          
          <div className="text-center">
            <Link href="#architecture-details" className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">
              View Detailed Architecture <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Security & Standards */}
      <section className="py-24 bg-zinc-50 dark:bg-zinc-950">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-bold tracking-tight mb-6">Security Standards & Component Integration</h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
                Built strictly adhering to the Engineering Handbook. Our shared component library guarantees consistency, while enterprise-grade security protocols keep your data safe.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg dark:bg-emerald-900/30 dark:text-emerald-400">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">CSP Compliance</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">No inline scripts. Strict Content Security Policy implementation.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-amber-100 text-amber-600 rounded-lg dark:bg-amber-900/30 dark:text-amber-400">
                    <Lock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Sanitized Inputs</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">All forms, searches, and logins use strict validation to prevent XSS and injections.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg dark:bg-indigo-900/30 dark:text-indigo-400">
                    <Code size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Shared Component Library</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Using the official documented design system for cohesive UI patterns.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-md">
              <Card className="p-8 shadow-2xl relative overflow-hidden border-t-4 border-t-indigo-600">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Globe size={100} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Secure Search</h3>
                <p className="text-sm text-zinc-500 mb-6">Try our sanitized input component from the UI library.</p>
                <form className="space-y-4 relative z-10" onSubmit={(e) => { e.preventDefault(); console.log("[Analytics] Search Submitted"); }}>
                  <div>
                    <label className="block text-sm font-medium mb-1">Property ID or Location</label>
                    <Input placeholder="e.g. San Francisco, CA" type="text" required pattern="^[a-zA-Z0-9 ,.-]+$" title="Only alphanumeric characters and standard punctuation allowed" />
                  </div>
                  <Button type="submit" className="w-full">Search Properties</Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
