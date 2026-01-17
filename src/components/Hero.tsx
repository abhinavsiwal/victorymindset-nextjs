"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/Button";
import { CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-48 pb-20 lg:pt-48 lg:pb-0 bg-white">
      
      {/* Static Background Gradients */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-brand-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[45vw] h-[45vw] bg-brand-accent/10 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Content */}
          <div className="flex flex-col gap-8 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-secondary/5 border border-brand-secondary/10 mx-auto lg:mx-0">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-accent" />
                <span className="text-xs font-bold text-brand-secondary tracking-widest uppercase">Elite Mindset Coaching</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-brand-secondary leading-[1.05]">
                Conquer <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  Your Anxiety.
                </span> <br/>
                Own Your Life.
              </h1>
              
              <p className="text-xl text-text-muted leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium">
                Premier hypnotherapy and resilience training for high-performers. Break free from stress and trauma with veteran-led strategies.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
              <Link href="https://calendly.com/victorymindset/strategy?month=2026-01" target="_blank" className="w-full sm:w-auto">
                <Button size="lg" className="h-16 px-10 text-lg w-full shadow-2xl shadow-brand-primary/20 bg-brand-primary hover:bg-brand-primary/90 rounded-2xl font-bold">
                  Book Free Consultation
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-16 px-10 text-lg w-full sm:w-auto border-2 border-brand-secondary/10 text-brand-secondary hover:bg-brand-secondary/5 rounded-2xl font-semibold">
                Explore Services
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-4 border-t border-brand-secondary/5 mt-4">
              <TrustBadge icon={ShieldCheck} text="Veteran-Owned" />
              <TrustBadge icon={CheckCircle2} text="Certified Experts" />
              <TrustBadge icon={Users} text="In-Person & Online" />
            </div>
          </div>

          {/* Right Column: Visual (Static) */}
          <div className="relative w-full aspect-[4/5] lg:aspect-square max-w-lg mx-auto lg:max-w-none">
            {/* Main Visual Container */}
            <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl shadow-brand-secondary/20 border-8 border-white ring-1 ring-black/5 bg-gray-100">
                
                {/* Hero Image */}
                <div className="relative w-full h-full">
                  <Image 
                    src="/assets/images/hero-hypnotherapy.jpg"
                    alt="Victory Mindset Hypnotherapy"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Subtle Overlay to ensure text readability if needed, though mostly visual here */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary/30 via-transparent to-transparent mix-blend-multiply" />
                </div>
            </div>

            {/* Static Badge - No Floating Animation */}
            <div className="absolute bottom-8 -left-4 sm:-left-8 z-20 bg-white p-5 rounded-2xl shadow-xl shadow-black/10 flex items-center gap-4 max-w-[260px] border border-gray-100">
              <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                <Users size={24} strokeWidth={2.5} />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-brand-secondary leading-none">500+</p>
                <p className="text-sm font-medium text-text-muted mt-1">Lives Transformed</p>
              </div>
            </div>

          </div>
          
        </div>
      </div>
    </section>
  );
}

function TrustBadge({ icon: Icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center gap-2.5 group cursor-default opacity-80 hover:opacity-100 transition-opacity">
      <div className="text-brand-primary">
        <Icon size={20} strokeWidth={2} />
      </div>
      <span className="text-sm font-semibold text-brand-secondary">{text}</span>
    </div>
  );
}
