"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";
import { Brain, BatteryWarning, ShieldAlert, Repeat, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StrugglesSolutions() {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-[30%] left-[-10%] w-[40rem] h-[40rem] bg-brand-primary/5 rounded-full blur-[120px]" />
         <div className="absolute bottom-[10%] right-[-10%] w-[35rem] h-[35rem] bg-brand-secondary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header: The Struggles */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16 max-w-4xl mx-auto space-y-4"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-secondary leading-[1.15]">
            If You’re Tired of Feeling <span className="text-brand-primary">Stuck</span>, Overwhelmed, or Out of Control — <span className="text-brand-accent">You’re Not Alone.</span>
          </h2>
          <p className="text-lg text-text-muted">
             Many high performers struggle silently with internal battles that logic alone can't fix.
          </p>
        </motion.div>

        {/* Problem Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          <ProblemCard 
            title="Chronic Anxiety" 
            desc="Overthinking every decision and feeling unable to switch off."
            icon={Brain}
            delay={0}
          />
          <ProblemCard 
            title="Lack of Confidence" 
            desc="Feeling like an imposter despite your external success."
            icon={ShieldAlert}
            delay={0.1}
          />
          <ProblemCard 
            title="Emotional Burnout" 
            desc="Exhausted by unresolved stress and past experiences."
            icon={BatteryWarning}
            delay={0.2}
          />
          <ProblemCard 
            title="Self-Sabotage" 
            desc="Repeating negative habits that hold you back from your potential."
            icon={Repeat}
            delay={0.3}
          />
        </div>

        {/* Visual Break / Connection */}
        <div className="flex justify-center mb-12">
            <motion.div 
               initial={{ height: 0 }}
               whileInView={{ height: 100 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: "easeInOut" }}
               className="w-[2px] bg-gradient-to-b from-transparent via-brand-primary to-brand-accent opacity-50"
            />
        </div>

        {/* Solution Block */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative max-w-5xl mx-auto text-center bg-brand-secondary/5 rounded-[3rem] p-8 md:p-12 lg:p-16 border border-white/50 shadow-2xl shadow-brand-secondary/5 overflow-hidden"
        >
            {/* Glow effect inside container */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-white/80 to-transparent pointer-events-none -z-10" />

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-secondary mb-6">
              Real change doesn’t happen at the surface level. <br className="hidden md:block"/>
              It happens at the <span className="text-brand-primary">subconscious level</span>.
            </h3>
            
            <p className="text-lg text-text-muted leading-relaxed max-w-3xl mx-auto mb-10">
              Willpower creates temporary change. Reprogramming creates transformation. 
              At Victory Mindset, we use advanced hypnotherapy and resilience coaching to bridge the gap between where you are and where you deserve to be—helping you reclaim your mind and your life.
            </p>

            <Link href="https://calendly.com/victorymindset/strategy?month=2026-01" target="_blank">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-brand-primary/20 hover:shadow-brand-primary/30 group">
                 Book Free Consultation <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
        </motion.div>

      </div>
    </section>
  );
}

function ProblemCard({ title, desc, icon: Icon, delay }: { title: string, desc: string, icon: any, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-3xl p-6 border border-brand-secondary/5 shadow-lg shadow-brand-secondary/5 hover:shadow-xl hover:border-brand-primary/20 transition-all duration-300 group"
    >
      <div className="w-12 h-12 rounded-2xl bg-brand-secondary/5 flex items-center justify-center text-brand-secondary mb-4 group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-colors">
        <Icon size={24} />
      </div>
      <h4 className="text-lg font-bold text-brand-secondary mb-2 group-hover:text-brand-primary transition-colors">{title}</h4>
      <p className="text-sm text-text-muted leading-relaxed">{desc}</p>
    </motion.div>
  );
}
