"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";
import { CheckCircle2, Heart, Award } from "lucide-react";

export default function FounderStory() {
  return (
    <section className="relative py-24 lg:py-32 bg-secondary/5 overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-brand-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-brand-accent/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Video (Stacks on top on mobile) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 lg:order-1 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-brand-secondary/10 border-4 border-white bg-white">
              <div className="aspect-video relative">
                 <video 
                   className="w-full h-full object-cover"
                   controls
                   poster="/assets/images/video-thumb.jpg"
                   playsInline
                   preload="metadata"
                 >
                   <source src="/assets/victorymindset-video.mp4" type="video/mp4" />
                   Your browser does not support the video tag.
                 </video>
                 
                 {/* Glass Overlay (only visible before play if we had a custom player, but using native controls for reliability/accessibility) */}
                 {/* Keeping it simple and native for tailored "Founder" feel, user asked for "intro video" */ }
              </div>
            </div>
            
            {/* Decorative Glow behind video */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-primary/20 to-brand-accent/20 rounded-[2.5rem] blur-xl -z-10 opacity-70" />
          </motion.div>

          {/* Right Column: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-2 lg:order-2 flex flex-col gap-8 text-left"
          >
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-secondary">
                Meet the Minds Behind <br/>
                <span className="text-brand-primary">Victory Mindset</span>
              </h2>
              
              <div className="h-1 w-20 bg-brand-accent rounded-full" />
            
              <p className="text-lg text-text-muted leading-relaxed">
                We are more than just coaches; we are veterans of resilience. Founded on the principles of service, integrity, and real transformation, Victory Mindset was created to bridge the gap between where you are and where you deserve to be.
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                We don't offer surface-level motivation. We specialize in deep, subconscious shifts that dismantle anxiety, trauma, and self-doubt at their core. Your journey to reclaiming control starts here.
              </p>
            </div>

            <div className="space-y-4">
              <BenefitItem 
                icon={Award} 
                title="Veteran-Owned & Mission Driven" 
                desc="Built on discipline, integrity, and a genuine desire to serve." 
              />
              <BenefitItem 
                icon={Heart} 
                title="Safe, Personalized Sessions" 
                desc="A judgment-free space tailored to your unique story and needs." 
              />
              <BenefitItem 
                icon={CheckCircle2} 
                title="Results-Focused Hypnotherapy" 
                desc="Proven techniques to reprogram subconscious blocks rapidly." 
              />
            </div>

            <div className="pt-4">
              <Link href="https://calendly.com/victorymindset/strategy?month=2026-01" target="_blank">
                <Button size="lg" className="px-8 shadow-xl shadow-brand-primary/10 hover:shadow-brand-primary/25">
                  Start Your Journey
                </Button>
              </Link>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

function BenefitItem({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="p-2 rounded-xl bg-white border border-brand-secondary/5 shadow-sm text-brand-primary shrink-0 mt-1">
        <Icon size={20} />
      </div>
      <div>
        <h4 className="text-lg font-bold text-brand-secondary">{title}</h4>
        <p className="text-text-muted leading-snug">{desc}</p>
      </div>
    </div>
  );
}
