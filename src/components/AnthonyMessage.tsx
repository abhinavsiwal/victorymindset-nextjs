"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function AnthonyMessage() {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      
      {/* Subtle Background Mesh */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-[20%] left-[-10%] w-[40rem] h-[40rem] bg-brand-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[30rem] h-[30rem] bg-brand-accent/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8 text-left order-2 lg:order-1"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-brand-primary">
                 <Quote size={32} className="opacity-20 rotate-180" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-secondary">
                A Message from Anthony
              </h2>
              <div className="h-1 w-24 bg-brand-accent rounded-full mt-2" />
            </div>

            <div className="space-y-6 text-lg text-text-muted leading-relaxed">
              <p>
                Thank you for visiting Victory Mindset, a place where our clients <span className="italic font-medium text-brand-secondary">get treated differently</span>. As an advanced hypnotherapy practitioner, I created Victory Mindset to help people improve their lives. I wanted to give people access to a service that could make a positive impact by resolving issues that impact their mental health.
              </p>
              
              <p>
                Historically, many people’s only exposure to hypnotherapy was when seeing a stage hypnotist or fictional portrayals in the media. These depictions have caused some to overlook a powerful therapy that can be the solution to overcoming obstacles like anxiety, depression, feeling stuck in life, or even recovering from traumatic experiences that impact day-to-day experiences.
              </p>

              <p>
                At Victory Mindset, we receive referrals from mental health practitioners, doctors, and other professionals in order to help their clients make progress on their problem. Our style of hypnotherapy is unique to the industry. We believe that our approach will help us accomplish our mission of making hypnotherapy a mainstream therapy, overcoming the things that get in the way of the life you want for yourself.
              </p>

              <p>
                We offer a strategy session to empower you with all the information you need to make a plan and understand what you can expect. In this session, we answer all your questions—from the science behind hypnotherapy to the cost of our sessions.
              </p>
            </div>
            
            {/* Signature Block (Visual Only) */}
            <div className="pt-4">
              <p className="font-handwriting text-2xl text-brand-secondary opacity-80" style={{ fontFamily: 'cursive' }}>
                Anthony
              </p>
              <p className="text-sm font-semibold text-brand-primary mt-1 uppercase tracking-wider">
                Founder, Victory Mindset
              </p>
            </div>

          </motion.div>

          {/* Right Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Image Frame */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-secondary/15 border border-white bg-white/50 backdrop-blur-sm z-10">
                 <div className="aspect-[1/1.1] relative">
                    <Image
                      src="/assets/images/anthony-portrait.jpg"
                      alt="Anthony - Founder of Victory Mindset"
                      fill
                      className="object-cover"
                    />
                 </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-primary/10 rounded-full blur-2xl -z-10" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-brand-accent/10 rounded-full blur-3xl -z-10" />
              
              {/* Floating Quote Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="absolute -bottom-6 right-6 z-20 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/60 max-w-[280px] hidden sm:block"
              >
                <p className="text-brand-secondary font-medium italic text-lg leading-snug">
                  "Our mission is making hypnotherapy a mainstream therapy."
                </p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
