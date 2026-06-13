"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { getWhatsAppProductUrl, products } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/animations";

const accentStyles: Record<string, string> = {
  burgundy: "group-hover:border-[#8b4545]/30",
  olive: "group-hover:border-olive/40",
  brown: "group-hover:border-brown/30",
  gold: "group-hover:border-gold/40",
  emerald: "group-hover:border-[#0f6b3a]/35",
  teal: "group-hover:border-[#0f8790]/35",
  maroon: "group-hover:border-[#9a1f2b]/35",
  blue: "group-hover:border-[#164d93]/35",
  purple: "group-hover:border-[#5d3594]/35",
  orange: "group-hover:border-[#e84016]/35",
};

export function FeaturedProducts() {
  return (
    <section id="products" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Collection"
          title="Featured Products"
          subtitle="Premium supplements crafted for every stage of your pet's wellness journey."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {products.map((product) => (
            <motion.article
              key={product.id}
              variants={fadeUp}
              className="group"
            >
              <div
                className={`premium-shadow flex h-full flex-col overflow-hidden rounded-2xl border border-beige bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl ${accentStyles[product.accent]}`}
              >
                <Link href={`#${product.slug}`} className="block">
                  <div className="relative aspect-[5/4] overflow-hidden bg-gradient-to-b from-beige/40 to-cream p-4 sm:aspect-[4/3] sm:p-6">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                    <div className="absolute top-3 right-3 rounded-full bg-brown/90 px-3 py-1 text-[10px] font-semibold tracking-wider text-cream uppercase sm:top-4 sm:right-4">
                      {product.volume}
                    </div>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="text-[10px] font-semibold tracking-[0.15em] text-gold uppercase">
                    {product.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl text-brown">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brown-light/70">
                    {product.benefit}
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <a
                      href={getWhatsAppProductUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#1fb85a]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Buy on WhatsApp
                    </a>
                    <Link
                      href={`#${product.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-brown transition-colors hover:text-gold"
                    >
                      View Details
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
