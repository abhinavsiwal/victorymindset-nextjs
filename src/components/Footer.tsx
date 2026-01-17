"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-secondary text-white pt-20 pb-10 overflow-hidden relative">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
          <div className="absolute top-[-20%] right-[-10%] w-[30rem] h-[30rem] bg-brand-primary rounded-full blur-[120px]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[30rem] h-[30rem] bg-brand-accent rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
               <div className="relative w-40 h-12">
                 <Image 
                   src="/logo.avif" 
                   alt="Victory Mindset" 
                   fill 
                   className="object-contain object-left brightness-0 invert" 
                 />
               </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering high-performers to break free from subconscious limits. Transform your mind, reclaim your life.
            </p>
            <div className="flex gap-4 pt-2">
               <SocialLink icon={Instagram} href="#" />
               <SocialLink icon={Facebook} href="#" />
               <SocialLink icon={Linkedin} href="#" />
               <SocialLink icon={Twitter} href="#" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <FooterLink href="#">Home</FooterLink>
              <FooterLink href="#">About Anthony</FooterLink>
              <FooterLink href="#">Our Services</FooterLink>
              <FooterLink href="#">Workshops</FooterLink>
              <FooterLink href="#">Contact Us</FooterLink>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              <FooterLink href="#">Hypnotherapy</FooterLink>
              <FooterLink href="#">Resilience Training</FooterLink>
              <FooterLink href="#">Public Speaking</FooterLink>
              <FooterLink href="#">Corporate Consulting</FooterLink>
              <FooterLink href="#">Online Courses</FooterLink>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact</h4>
            <ul className="space-y-4">
               <li className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin size={18} className="text-brand-primary shrink-0 mt-0.5" />
                  <span>Cincinnati, OH<br/>Serving Clients Worldwide</span>
               </li>
               <li className="flex items-center gap-3 text-gray-400 text-sm">
                  <Phone size={18} className="text-brand-primary shrink-0" />
                  <span>(555) 123-4567</span>
               </li>
               <li className="flex items-center gap-3 text-gray-400 text-sm">
                  <Mail size={18} className="text-brand-primary shrink-0" />
                  <span>info@victorymindset.com</span>
               </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {currentYear} Victory Mindset. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon: Icon, href }: { icon: any, href: string }) {
  return (
    <Link href={href} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-primary hover:text-white transition-all duration-300">
      <Icon size={18} />
    </Link>
  );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-gray-400 hover:text-brand-primary transition-colors text-sm inline-flex items-center gap-2 group">
        <span className="w-0 overflow-hidden group-hover:w-2 transition-all duration-300 h-[1px] bg-brand-primary"></span>
        {children}
      </Link>
    </li>
  );
}
