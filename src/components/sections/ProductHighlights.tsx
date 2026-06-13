"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import { getWhatsAppProductUrl, products } from "@/lib/data";
import { slideInLeft, slideInRight } from "@/lib/animations";

const accentBg: Record<string, string> = {
  burgundy: "from-[#f8f0f0] to-beige",
  olive: "from-[#f4f6ef] to-beige",
  brown: "from-beige to-cream",
  gold: "from-[#faf5eb] to-beige",
  emerald: "from-[#edf7f0] to-beige",
  teal: "from-[#ebf8f8] to-beige",
  maroon: "from-[#fbeeee] to-beige",
  blue: "from-[#eef4fb] to-beige",
  purple: "from-[#f4eefb] to-beige",
  orange: "from-[#fff1e8] to-beige",
};

export function ProductHighlights() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            In Detail
          </span>
          <h2 className="mt-4 font-display text-3xl text-brown sm:text-4xl lg:text-5xl text-balance">
            Crafted For Lasting Wellness
          </h2>
        </div>

        <div className="flex flex-col gap-24 sm:gap-32">
          {products.map((product, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={product.id}
                id={product.slug}
                className="scroll-mt-28"
              >
                <div
                  className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                    isReversed ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  <motion.div
                    variants={isReversed ? slideInRight : slideInLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    className={`relative ${isReversed ? "lg:[direction:ltr]" : ""}`}
                  >
                    <div
                      className={`absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br ${accentBg[product.accent]} opacity-60`}
                    />
                    <div className="premium-shadow-lg relative overflow-hidden rounded-[2rem] border border-beige bg-white p-6 sm:p-8">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={700}
                        height={500}
                        className="h-auto w-full rounded-xl object-contain"
                      />
                    </div>
                    <div className="absolute -bottom-4 left-8 rounded-2xl bg-brown px-5 py-3 text-cream sm:left-12">
                      <span className="text-xs tracking-wider text-gold uppercase">
                        {product.category}
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={isReversed ? slideInLeft : slideInRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    className={isReversed ? "lg:[direction:ltr]" : ""}
                  >
                    <span className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                      {product.volume}
                    </span>
                    <h3 className="mt-3 font-display text-3xl text-brown sm:text-4xl">
                      {product.name}
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-brown-light/80">
                      {product.description}
                    </p>

                    <ul className="mt-8 space-y-4">
                      {product.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-olive/15 text-olive">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </span>
                          <span className="text-sm font-medium text-brown sm:text-base">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-10">
                      <a
                        href={getWhatsAppProductUrl(product)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#25D366]/20 transition-colors hover:bg-[#1fb85a]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Buy on WhatsApp
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
