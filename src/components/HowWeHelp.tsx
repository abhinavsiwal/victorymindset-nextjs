"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Mic2, BrainCircuit, Sparkles, TrendingUp, Users, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HowWeHelp() {
  return (
    <section className="relative py-24 lg:py-32 bg-secondary/5 overflow-hidden">
      
      {/* Background Brand Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03]">
        <Image src="/logo.avif" alt="" width={800} height={800} />
      </div>

      {/* Decorative Gradients */}
      <div className="absolute top-0 w-full h-full pointer-events-none z-0">
         <div className="absolute top-[10%] left-[5%] w-[30rem] h-[30rem] bg-brand-primary/10 rounded-full blur-[120px]" />
         <div className="absolute bottom-[10%] right-[5%] w-[30rem] h-[30rem] bg-brand-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="text-center mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 rounded-full mb-2 border border-brand-primary/20">
             <Sparkles size={14} className="text-brand-primary" />
             <span className="text-xs font-semibold text-brand-secondary uppercase tracking-widest">Our Expertise</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-secondary">
            How We Will <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Help You</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Column 1: Hypnotherapy */}
          <ServiceCard 
            title="Hypnotherapy" 
            icon={BrainCircuit}
            delay={0}
            gradient="from-blue-500/20 to-cyan-500/20"
          >
            <p className="text-text-muted mb-6 leading-relaxed">
              Unlock your subconscious to rewrite limiting beliefs. Hypnotherapy is a powerful, evidence-based tool for motivating healthy lifestyle changes, managing stress, and resolving deep-seated issues that traditional talk therapy might miss.
            </p>
            <div className="bg-white/50 rounded-xl p-4 border border-white/50 shadow-sm mb-6">
               <p className="text-sm font-semibold text-brand-secondary mb-3 uppercase tracking-wide opacity-80">Key Areas of Success</p>
               <ul className="space-y-2">
                {[
                  "Weight Loss & Healthy Eating", "Smoking Cessation", "Motivation & Drive", 
                  "Confidence & Self-Esteem", "Performance & Test Anxiety", 
                  "Pain Management", "Fears & Phobias", "Grief & Trauma Recovery"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-text-muted">
                    <Check size={14} className="text-brand-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ServiceCard>

          {/* Column 2: Public Speaking (Expanded) */}
          <ServiceCard 
            title="Public Speaking" 
            icon={Mic2}
            delay={0.2}
            isCenter
            gradient="from-brand-primary/20 to-brand-secondary/20"
          >
            <p className="text-text-muted leading-relaxed mb-6">
              Make your next event unforgettable. Anthony delivers high-impact talks that blend military discipline with psychological insight. From military units to Fortune 500 leadership seminars (like P&G), his message resonates with high-performers everywhere.
            </p>
            
            <div className="bg-brand-primary/5 rounded-xl p-4 border border-brand-primary/10 shadow-inner mb-6">
               <p className="text-sm font-bold text-brand-secondary mb-3 uppercase tracking-wide">Signature Topics</p>
               <ul className="space-y-3">
                 <TopicItem icon={Shield} text="Forged in Fire: Building Unbreakable Resilience" />
                 <TopicItem icon={Users} text="Leadership Psychology for High-Stakes Environments" />
                 <TopicItem icon={TrendingUp} text="The Victory Mindset: Conquering Self-Doubt" />
                 <TopicItem icon={BrainCircuit} text="Mental Performance Under Pressure" />
               </ul>
            </div>

            <div className="mt-auto pt-4 border-t border-brand-secondary/10">
                <p className="text-sm text-text-muted italic text-center">
                    "Inspiring, actionable, and deeply transformative."
                </p>
            </div>
          </ServiceCard>

          {/* Column 3: Workshops */}
          <ServiceCard 
            title="Resilient Skills Workshops" 
            icon={Users}
            delay={0.4}
            gradient="from-purple-500/20 to-indigo-500/20"
          >
             <p className="text-text-muted mb-6 leading-relaxed">
               A comprehensive program focusing on 12 researched-based skills used by the world's most resilient people. These workshops are designed to build cohesion, empathy, and effectiveness in both professional and personal arenas.
             </p>
             <div className="bg-white/50 rounded-xl p-4 border border-white/50 shadow-sm">
                <p className="text-sm font-semibold text-brand-secondary mb-3 uppercase tracking-wide opacity-80">The 12 Core Skills</p>
                <div className="grid grid-cols-1 gap-y-2">
                  {[
                    "Gratitude", "Owning Your Goals", "Applying Your Strengths", "Controlling Your Thinking",
                    "Building Bridges", "Cultivating Empathy", "Mindfulness", "Personal Boundaries",
                    "Intentional Expectations", "What's the Standard", "Physical Wellness", "Challenging Yourself"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />
                      {item}
                    </div>
                  ))}
               </div>
            </div>
          </ServiceCard>

        </div>
      </div>
    </section>
  );
}

function ServiceCard({ 
  title, 
  icon: Icon, 
  children, 
  delay, 
  isCenter = false,
  gradient
}: { 
  title: string; 
  icon: any; 
  children: React.ReactNode; 
  delay: number;
  isCenter?: boolean;
  gradient: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={cn(
        "relative flex flex-col p-8 rounded-[2.5rem] transition-all duration-500 group overflow-hidden",
        isCenter 
          ? "bg-white shadow-2xl shadow-brand-primary/10 border-2 border-brand-primary/10 scale-105 z-20" 
          : "bg-white/40 backdrop-blur-xl border border-white/60 shadow-lg hover:bg-white/60 hover:shadow-xl z-10"
      )}
    >
        {/* Hover Gradient Overlay */}
        <div className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500",
            gradient
        )} />

        {/* Header */}
        <div className="flex flex-col mb-6 relative z-10">
            <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-lg",
                isCenter ? "bg-gradient-to-br from-brand-primary to-brand-secondary text-white" : "bg-white text-brand-primary border border-brand-primary/10"
            )}>
                <Icon size={28} />
            </div>
            <h3 className="text-2xl font-bold text-brand-secondary group-hover:text-brand-primary transition-colors duration-300">{title}</h3>
            <div className="h-1 w-12 bg-gray-200 mt-3 rounded-full group-hover:w-20 group-hover:bg-brand-accent transition-all duration-500" />
        </div>

        {/* Content */}
        <div className="flex-1 relative z-10">
            {children}
        </div>
    </motion.div>
  );
}

function TopicItem({ icon: Icon, text }: { icon: any, text: string }) {
    return (
        <li className="flex items-start gap-3">
            <div className="mt-0.5 text-brand-primary">
                <Icon size={16} />
            </div>
            <span className="text-sm font-medium text-brand-secondary leading-snug">{text}</span>
        </li>
    )
}
