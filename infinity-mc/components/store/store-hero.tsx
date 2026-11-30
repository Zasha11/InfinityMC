
import catFront from "@/assets/images/products/lucky-cat-squishy-front.png";
import peanutPink from "@/assets/images/products/summer-breezer-peanut-pink.png";
import Image from "next/image";
import Link from "next/link";

export function StoreHero() {
  return (
    <section className="mx-auto grid max-w-336 grid-cols-2 items-center bg-[linear-gradient(115deg,#fffdf9,#fff0d7)] max-sm:grid-cols-1" aria-labelledby="store-heading">
      <div className="px-14 py-17 max-[1000px]:px-7.5 max-[1000px]:py-12.5 max-sm:px-6 max-sm:py-10">
        <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-gold-dark">SMALL SQUEEZES. BIG PERSONALITY.</p>
        <h1 id="store-heading" className="mb-6 font-[Georgia,serif] text-[clamp(44px,5.2vw,76px)] leading-[1.04] font-normal tracking-[-0.05em]">
          A little squish.<br />A little joy.
        </h1>
        <p className="max-w-96 text-base leading-[1.9] text-[#78685c]">
          Meet the characters that make everyday breaks a little more playful.
          From a rosy-cheeked cat to a peanut full of personality, find a squishy
          to keep close or give to someone who makes you smile.
        </p>
        <a className="mt-7.5 inline-flex items-center justify-center rounded-[5px] border border-gold bg-[#980e0d] px-6 py-4 text-sm font-medium text-white no-underline hover:bg-[#790b0a]" href="#collection">
          Meet the squishies
        </a>
        <p className="mt-6 text-sm text-[#78685c]">Cute characters for your desk, your breaks, and your favourite people.</p>
      </div>
      <div className="grid grid-cols-2 items-center gap-4 p-6 sm:py-12 sm:pr-8 sm:pl-0">
        <Link href="/store/lucky-cat-squishy" className="group mt-10 block overflow-hidden rounded-t-full rounded-b-xl bg-[#fff0b8] text-[#38251b] no-underline">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={catFront.src} alt="Lucky Cat Squishy with rosy cheeks and yellow patches" fill sizes="(max-width: 640px) 45vw, 23vw" className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" preload />
          </div>
          <p className="px-3 py-4 text-center text-sm font-semibold">Lucky Cat Squishy</p>
        </Link>
        <Link href="/store/summer-breezer-squishy-peanut" className="group mb-10 block overflow-hidden rounded-t-full rounded-b-xl bg-[#f9dce9] text-[#38251b] no-underline">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={peanutPink.src} alt="Summer Breezer Squishy Peanut with a cheerful pink smile" fill sizes="(max-width: 640px) 45vw, 23vw" className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
          </div>
          <p className="px-3 py-4 text-center text-sm font-semibold">Summer Breezer Peanut</p>
        </Link>
      </div>
    </section>
  );
}
