"use client";

import peanutBanner from "@/assets/images/banners/infinitymall/squishy-peanuts-v2.png";
import catBanner from "@/assets/images/banners/infinitymall/lucky-cat-squishy-v3.png";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    image: peanutBanner.src,
    title: "Squishy Peanuts",
    href: "/store/summer-breezer-squishy-peanut",
    alt: "Squishy Peanuts: meet your new peanut buddies. Buy a smile, give a smile. Every purchase is a RM2 donation to charity.",
  },
  {
    image: catBanner.src,
    title: "Lucky Cat Squishy",
    href: "/store/lucky-cat-squishy",
    alt: "Lucky Cat Squishy: meet your new cat friend. Buy a smile, give a smile. Every purchase is a RM2 donation to charity.",
  },
];

export function StoreBanner() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing, hovered]);

  return (
    <section
      className="w-full"
      aria-label="InfinityMall featured products"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setPlaying(false)}
    >
      <div className="relative aspect-[7257/1890] overflow-hidden" aria-live={playing ? "off" : "polite"}>
        {slides.map((slide, slideIndex) => (
          <div
            key={slide.image}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${slides.length}: ${slide.title}`}
            aria-hidden={slideIndex !== index}
            inert={slideIndex !== index}
            className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <Link href={slide.href} className="relative block h-full w-full focus-visible:-outline-offset-4">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="100vw"
                className="object-contain"
                preload={slideIndex === 0}
                loading={slideIndex === 0 ? undefined : "eager"}
              />
            </Link>
          </div>
        ))}
      </div>
      <div className="flex min-h-14 items-center justify-center gap-2 bg-[#fff7e8] px-4">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Show ${slide.title} banner`}
            aria-current={slideIndex === index ? "true" : undefined}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full"
            onClick={() => {
              setIndex(slideIndex);
              setPlaying(false);
            }}
          >
            <span className={`h-2 rounded-full transition-all motion-reduce:transition-none ${slideIndex === index ? "w-7 bg-[#980e0d]" : "w-2 bg-[#9b8877]"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
