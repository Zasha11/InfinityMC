"use client";

import infinityMallLogo from "@/assets/images/infinity-mall-logo.png";
import officeBanner from "@/assets/images/banners/banner-0.webp";
import awards2014Banner from "@/assets/images/banners/banner-1.webp";
import awards2018Banner from "@/assets/images/banners/banner-2.webp";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    eyebrow: "VISIT OUR OFFICE",
    title: "A familiar face for your business.",
    description:
      "Meet our team in Kuching for practical support with your company’s next steps.",
    image: officeBanner.src,
    imageAlt: "Infinity Management Consultants office building in Gala City, Kuching",
    imagePosition: "object-left",
    caption: "Let’s talk business.",
  },
  {
    eyebrow: "SME100 AWARDS · 2014",
    title: "Celebrating a milestone.",
    description:
      "A look back at the SME100 Awards in 2014, an important moment in our company’s journey.",
    image: awards2014Banner.src,
    imageAlt: "Group photograph at the SME100 Awards ceremony in 2014",
    imagePosition: "object-left",
    caption: "Part of our story.",
  },
  {
    eyebrow: "BUSINESS EXCELLENCE · 2018",
    title: "A commitment to service.",
    description:
      "Remembering the 2018 Sin Chew Business Excellence Awards and the people behind our progress.",
    image: awards2018Banner.src,
    imageAlt: "Award presentation at the Sin Chew Business Excellence Awards in 2018",
    imagePosition: "object-center",
    caption: "Built on lasting relationships.",
  },
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const timer = window.setInterval(() => {
      if (!document.hidden)
        setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
    <section
      className="mx-auto grid max-w-360 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] overflow-hidden border-b border-gold-border bg-[linear-gradient(115deg,#fffdf9,#f8f0df)] text-[#38251b] max-[640px]:grid-cols-1 [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#980e0d]"
      aria-labelledby="company-heading"
    >
      <div className="mx-auto grid h-full min-h-100 w-full max-w-360 grid-cols-1 grid-rows-[1fr_auto] gap-0 p-12 max-[900px]:gap-x-7 max-[900px]:px-6 max-[900px]:pb-7 max-[640px]:pt-10">
        <div className="self-center">
          <p className="mb-5 text-xs font-bold tracking-[0.13em] text-gold-dark">YOUR TRUSTED BUSINESS PARTNER</p>
          <h1 id="company-heading" className="m-0 max-w-155 font-[Georgia,serif] text-[clamp(38px,4.3vw,62px)] leading-[1.08] font-bold tracking-[-0.035em] text-balance max-[900px]:text-[42px] max-[640px]:text-[40px]">Infinity Management Consultants</h1>
          <p className="mt-6 max-w-127.5 text-base leading-[1.8] text-[#6a5a4f]">
            We help businesses in Malaysia start, manage and grow with company
            incorporation, corporate secretarial and business advisory services.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4 max-[640px]:gap-3">
          <a href="#services" className="inline-flex items-center justify-center gap-4 rounded-[5px] border border-gold bg-[#980e0d] px-5.5 py-3.5 text-sm font-semibold text-white no-underline hover:bg-[#790b0a] max-[640px]:px-4 max-[640px]:py-3.25">
            Explore our services <ArrowRight size={19} aria-hidden="true" />
          </a>
          <a href="#location" className="inline-flex items-center justify-center gap-4 rounded-[5px] border border-[#967148] px-5.5 py-3.5 text-sm font-semibold text-[#76532e] no-underline hover:bg-[#eee5d8] max-[640px]:px-4 max-[640px]:py-3.25">Find our office</a>
        </div>
      </div>
      <div className="flex min-w-0 flex-col items-center justify-center border-l border-gold-border bg-[linear-gradient(115deg,#fffdf9,#f8f0df)] p-8 text-center text-[#38251b] max-[900px]:px-4.5 max-[900px]:py-6 max-[640px]:border-t max-[640px]:border-l-0 max-[640px]:px-6 max-[640px]:py-8">
        <Image
          src={infinityMallLogo.src}
          alt="InfinityMall"
          width={1200}
          height={350}
          sizes="220px"
          className="h-auto w-full max-w-55"
        />
        <p className="mx-auto my-6 max-w-75 text-sm leading-[1.7] text-[#6a5a4f]">
          Playful squishy characters to brighten your everyday.
        </p>
        <Link href="/store" className="inline-flex justify-center rounded-[5px] border border-gold bg-[#980e0d] px-5 py-3.25 text-sm font-semibold text-white no-underline hover:bg-[#790b0a]">
          Explore InfinityMall
        </Link>
      </div>
    </section>
    <section className="relative mx-auto max-w-360 overflow-hidden border-b border-gold-border bg-[#f8f0df] text-[#38251b]" aria-label="Business introduction slideshow">
      <div className="isolate grid" role="region" aria-label="Business introduction slideshow" aria-roledescription="carousel" aria-live="off">
        {slides.map((slide, slideIndex) => {
          const active = slideIndex === index;
          const previous =
            slideIndex === (index + slides.length - 1) % slides.length;
          return (
            <div
              key={slide.eyebrow}
              className={`min-w-0 bg-[#f8f0df] [grid-area:1/1] ${
                active
                  ? "visible z-2 [clip-path:inset(0_0_0_0)] transition-[clip-path] duration-850 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  : previous
                    ? "pointer-events-none visible z-1 [clip-path:inset(0_0_0_0)]"
                    : "invisible [clip-path:inset(0_100%_0_0)]"
              }`}
              aria-hidden={!active}
              inert={!active}
            >
              <div className="grid h-full min-h-100 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-stretch max-[760px]:grid-cols-1 max-[760px]:gap-0">
                <div className="relative col-start-2 row-start-1 self-stretch overflow-hidden bg-[#ede2cd] [mask-image:linear-gradient(to_right,transparent,black_40%)] max-[760px]:col-start-1 max-[760px]:row-start-2 max-[760px]:aspect-video max-[760px]:min-h-50">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1440px) 33vw, 480px"
                    className={`object-cover ${slide.imagePosition}`}
                  />
                </div>
                <div className="col-start-1 row-start-1 self-center px-12 pt-12 pb-22 max-[900px]:px-6 max-[900px]:pt-6 max-[900px]:pb-20">
                  <div className="self-center">
                    <p className="mb-4 text-xs font-bold tracking-[0.13em] text-gold-dark">{slide.eyebrow}</p>
                    <h2 className="m-0 max-w-195 font-[Georgia,serif] text-[clamp(28px,3vw,42px)] leading-[1.08] font-bold tracking-[-0.035em] text-balance">{slide.title}</h2>
                    <p className="mt-6 max-w-140 text-[15px] leading-[1.8] text-[#6a5a4f]">{slide.description}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 max-[640px]:gap-3">
                    <p className="m-0 font-[Georgia,serif] text-base leading-[1.6] text-[#76532e] italic">{slide.caption}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute bottom-6 left-12 z-3 flex items-center justify-center gap-1 max-[900px]:left-6">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.eyebrow}
            type="button"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-[#980e0d] before:size-2 before:rounded-full before:bg-[#bfa88c] before:content-[''] hover:bg-[#eedecc] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#980e0d] aria-current:before:bg-[#980e0d]"
            aria-label={`Show slide ${slideIndex + 1}: ${slide.title}`}
            aria-current={slideIndex === index ? "true" : undefined}
            onClick={() => setIndex(slideIndex)}
          />
        ))}
      </div>
    </section>
    </>
  );
}
