"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const bannerWhatsAppUrl = `https://wa.me/916399555541?text=${encodeURIComponent(
  "Hello Dr. Amit, I am interested in Meow & Chow products. Please share product details and buying options."
)}`;

const banners = [
  {
    src: "/images/banners/banner-coat-n-shine-wellness.webp",
    alt: "Premium nutrition and wellness for dogs and cats",
  },
  {
    src: "/images/banners/banner-ezycef-pet.webp",
    alt: "Ezycef Pet infection care banner",
  },
  {
    src: "/images/banners/banner-vitaric-plus.webp",
    alt: "Vitaric Plus complete nutrition banner",
  },
  {
    src: "/images/banners/banner-coat-n-shine-bond.webp",
    alt: "Better nutrition stronger bond banner",
  },
  {
    src: "/images/banners/banner-ezylexin-600.webp",
    alt: "Ezylexin 600 bacterial infection care banner",
  },
] as const;

export function BannerCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % banners.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-cream pt-16 sm:pt-20 lg:pt-24">
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <a
            key={banner.src}
            href={bannerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block min-w-full"
            aria-label="Enquire on WhatsApp about Meow & Chow products"
          >
            <div className="relative aspect-[4/3] w-full bg-beige/50 sm:aspect-[16/9] xl:aspect-[16/8]">
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                className="object-contain object-center"
                sizes="100vw"
                priority={index === 0}
              />
            </div>
          </a>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-white/65 px-3 py-2 backdrop-blur sm:bottom-4">
        {banners.map((banner, index) => (
          <button
            key={banner.src}
            type="button"
            onClick={() => setActive(index)}
            className={`h-2.5 rounded-full transition-all ${
              active === index ? "w-9 bg-brown" : "w-2.5 bg-brown/35"
            }`}
            aria-label={`Show banner ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
