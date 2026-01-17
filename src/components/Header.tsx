"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/Button";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (menu: string) => setActiveDropdown(menu);
  const handleMouseLeave = () => setActiveDropdown(null);

  // Floating Island logic:
  // When scrolled, it becomes a compact "island" with borders and strong blur.
  // At top, it is wider and cleaner.
  
  return (
    <>
      <header
        className={cn(
          "fixed top-4 left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-out px-4",
          // Removed full width 'top-0' in favor of floating centered layout
        )}
      >
        <motion.div
           initial={{ y: -20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           className={cn(
            "w-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-between backdrop-blur-xl border border-white/40 shadow-xl shadow-brand-primary/5",
            isScrolled 
              ? "max-w-4xl rounded-full px-6 py-3 bg-white/70" 
              : "max-w-6xl rounded-[2rem] px-8 py-5 bg-white/40 border-white/20"
           )}
        >
          {/* Logo & Tagline */}
          <Link href="/" className="flex items-center gap-3 group z-20 shrink-0">
            <div className={cn("relative overflow-hidden rounded-full shadow-lg shadow-brand-primary/20 transition-all duration-300 group-hover:scale-105", 
               isScrolled ? "w-9 h-9" : "w-11 h-11")}>
               <Image
                src="/logo.avif"
                alt="Victory Mindset Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className={cn(
                "bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-accent bg-clip-text text-transparent font-extrabold tracking-tight transition-all duration-300 group-hover:to-brand-primary",
                isScrolled ? "text-lg" : "text-xl"
              )}>
                Victory Mindset
              </span>
              <span className={cn(
                "uppercase tracking-[0.2em] text-text-muted font-semibold transition-all duration-300",
                isScrolled ? "text-[0.55rem] opacity-0 h-0 overflow-hidden" : "text-[0.65rem] opacity-80 h-auto"
              )}>
                Hypnotherapy & Coaching
              </span>
            </div>
          </Link>

          {/* Desktop Nav (Custom Hover) */}
          <nav className="hidden md:flex items-center gap-6 z-20">
            
            {/* About Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => handleMouseEnter('about')}
              onMouseLeave={handleMouseLeave}
            >
              <button className="flex items-center gap-1 text-sm font-semibold text-text-main hover:text-brand-primary transition-colors py-2 px-2">
                About <ChevronDown size={14} className={cn("transition-transform duration-300 opacity-50", activeDropdown === 'about' ? "rotate-180" : "")} />
              </button>
              <AnimatePresence>
                {activeDropdown === 'about' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 10, scale: 0.95, filter: "blur(10px)" }}
                    transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-52"
                  >
                    <div className="bg-white/90 backdrop-blur-2xl rounded-2xl border border-white/50 shadow-2xl shadow-brand-primary/10 p-2 overflow-hidden ring-1 ring-black/5">
                      <DropdownLink href="/about-anthony" title="About Anthony" subtitle="Meet the founder" />
                      <DropdownLink href="/about-michelle" title="About Michelle" subtitle="Meet our partner" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => handleMouseEnter('services')}
              onMouseLeave={handleMouseLeave}
            >
              <button className="flex items-center gap-1 text-sm font-semibold text-text-main hover:text-brand-primary transition-colors py-2 px-2">
                Services <ChevronDown size={14} className={cn("transition-transform duration-300 opacity-50", activeDropdown === 'services' ? "rotate-180" : "")} />
              </button>
               <AnimatePresence>
                {activeDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 10, scale: 0.95, filter: "blur(10px)" }}
                    transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-60"
                  >
                    <div className="bg-white/90 backdrop-blur-2xl rounded-2xl border border-white/50 shadow-2xl shadow-brand-primary/10 p-2 overflow-hidden ring-1 ring-black/5">
                      <DropdownLink href="/anthony-services" title="Anthony's Services" subtitle="Performance coaching"/>
                      <DropdownLink href="https://www.michellem-k.com" title="Michelle's Services" subtitle="External consultation" target="_blank" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink href="/faqs">FAQs</NavLink>
            <NavLink href="/contact">Contact</NavLink>
            <NavLink href="https://www.bonfire.com/store/victory-mindset/" target="_blank">Shop</NavLink>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 z-20">
            <div className="hidden md:block">
              <Link href="https://calendly.com/victorymindset/strategy?month=2026-01" target="_blank">
                <Button size={isScrolled ? "sm" : "md"} variant="primary" className="rounded-full shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/50 hover:scale-105 transition-all duration-300 bg-gradient-to-r from-brand-primary to-brand-accent border-0">
                  Book Consultation
                </Button>
              </Link>
            </div>
            
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 text-brand-secondary hover:text-brand-primary transition-colors bg-white/50 rounded-full hover:bg-white/80"
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-white/60 backdrop-blur-[50px] md:hidden"
          >
             {/* Decorative Background Blobs */}
             <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[-20%] left-[-20%] w-[50vh] h-[50vh] bg-brand-primary/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vh] h-[40vh] bg-brand-accent/20 rounded-full blur-[80px]" />
             </div>

            {/* Mobile Header */}
            <div className="flex items-center justify-between p-6">
               <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3">
                  <div className="relative w-10 h-10 overflow-hidden rounded-full shadow-lg shadow-brand-primary/20">
                     <Image src="/logo.avif" alt="Victory Mindset" fill className="object-cover" />
                  </div>
                  <span className="text-lg font-extrabold tracking-tight text-brand-secondary">
                    Victory Mindset
                  </span>
               </Link>
               
               <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 rounded-full bg-white/50 border border-white hover:bg-white transition-colors shadow-sm"
                >
                  <X size={24} className="text-brand-secondary" />
               </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
               <div className="space-y-4">
                  {/* About Accordion */}
                  <MobileAccordion 
                    title="About" 
                    items={[
                      { href: "/about-anthony", label: "About Anthony" },
                      { href: "/about-michelle", label: "About Michelle" }
                    ]} 
                    closeMenu={() => setIsMobileMenuOpen(false)}
                  />

                  {/* Services Accordion */}
                  <MobileAccordion 
                    title="Services" 
                    items={[
                      { href: "/anthony-services", label: "Anthony's Services" },
                      { href: "https://www.michellem-k.com", label: "Michelle's Services", target: "_blank" }
                    ]} 
                    closeMenu={() => setIsMobileMenuOpen(false)}
                  />
                  
                  <MobileNavLink href="/faqs" onClick={() => setIsMobileMenuOpen(false)}>FAQs</MobileNavLink>
                  <MobileNavLink href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</MobileNavLink>
                  <MobileNavLink href="https://www.bonfire.com/store/victory-mindset/" target="_blank" onClick={() => setIsMobileMenuOpen(false)}>Shop</MobileNavLink>
               </div>
            </div>

            {/* Mobile Footer CTA */}
            <div className="p-6 pb-10">
               <Link href="https://calendly.com/victorymindset/strategy?month=2026-01" target="_blank" onClick={() => setIsMobileMenuOpen(false)}>
                 <Button fullWidth size="lg" className="h-14 text-lg rounded-[2rem] shadow-xl shadow-brand-primary/20 bg-gradient-to-r from-brand-primary to-brand-accent border-0">
                    Book Free Consultation
                 </Button>
               </Link>
               
               <div className="mt-6 text-center text-xs text-text-muted/60 uppercase tracking-widest">
                  Transform Your Mind. Reclaim Your Life.
               </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Helper Components
function NavLink({ href, children, target }: { href: string; children: React.ReactNode; target?: string }) {
  return (
    <Link href={href} target={target} className="text-sm font-semibold text-text-main hover:text-brand-primary transition-colors relative group px-2 py-1">
      {children}
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand-primary rounded-full transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100" />
    </Link>
  );
}

function DropdownLink({ href, title, subtitle, target }: { href: string; title: string, subtitle?: string, target?: string }) {
  return (
    <Link 
      href={href} 
      target={target}
      className="block px-4 py-3 rounded-xl transition-all duration-200 hover:bg-brand-primary/5 hover:scale-[1.02] group"
    >
      <div className="text-sm font-semibold text-text-main group-hover:text-brand-primary transition-colors">{title}</div>
      {subtitle && <div className="text-xs text-text-muted group-hover:text-brand-primary/70 transition-colors mt-0.5">{subtitle}</div>}
    </Link>
  );
}

function MobileNavLink({ href, children, onClick, target }: { href: string, children: React.ReactNode, onClick: () => void, target?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link 
        href={href} 
        target={target}
        onClick={onClick}
        className="block text-2xl font-bold text-brand-secondary hover:text-brand-primary transition-colors py-2"
      >
        {children}
      </Link>
    </motion.div>
  )
}

function MobileAccordion({ title, items, closeMenu }: { title: string, items: { href: string, label: string, target?: string }[], closeMenu: () => void }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex items-center justify-between w-full text-2xl font-bold text-brand-secondary hover:text-brand-primary transition-colors py-2"
      >
        {title}
        <ChevronDown size={20} className={cn("transition-transform duration-300", isOpen ? "rotate-180 text-brand-primary" : "text-brand-secondary/50")} />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pl-4 border-l-2 border-brand-primary/10 ml-2 my-2 space-y-2">
              {items.map((item, idx) => (
                <Link 
                  key={idx}
                  href={item.href}
                  target={item.target}
                  onClick={closeMenu}
                  className="block text-lg font-medium text-text-muted hover:text-brand-primary py-2"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
