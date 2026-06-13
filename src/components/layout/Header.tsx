"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { navLinks } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled ? "glass premium-shadow py-3" : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="relative z-50 flex min-w-0 items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/images/logo.webp"
            alt="Meow & Chow"
            width={52}
            height={52}
            className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-13 sm:w-13"
            priority
          />
          <div className="hidden sm:block">
            <span className="font-display text-lg leading-none tracking-tight text-brown">
              Meow & Chow
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.15em] text-brown-light/60">
              Premium Nutrition
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brown-light/80 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:6399555541"
            className="flex items-center gap-2 text-sm font-medium text-brown-light/70 transition-colors hover:text-gold"
          >
            <Phone className="h-4 w-4" />
            <span>Dr. Amit</span>
          </a>
          <Button href="#products" variant="secondary" size="sm">
            Shop Products
          </Button>
        </div>

        <button
          className="relative z-50 rounded-full bg-cream/70 p-2 text-brown backdrop-blur lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex min-h-dvh flex-col overflow-y-auto bg-cream px-5 pt-24 pb-8 lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-2xl px-4 py-4 text-lg font-medium text-brown transition-colors hover:bg-beige"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <a
                href="tel:6399555541"
                className="flex items-center justify-center gap-2 rounded-2xl bg-beige py-4 text-sm font-medium text-brown"
              >
                <Phone className="h-4 w-4" />
                Dr. Amit · 6399555541
              </a>
              <Button href="#products" variant="secondary" size="lg" className="w-full">
                Shop Products
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
