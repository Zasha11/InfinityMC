
import infinityMallLogo from "@/assets/images/infinity-mall-logo.png";
import Link from "next/link";
import Image from "next/image";
import { StoreSocial } from "./store-social";

export function StoreFooter() {
  return (
    <footer className="w-full border-t-3 border-gold bg-[#2e1c19] text-[#f9f2e8] [&_a:focus-visible]:outline-[#e7c79e]">
      <div className="mx-auto grid max-w-360 items-center gap-8 px-6 py-10 sm:px-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
        <div>
          <Link href="/store" aria-label="InfinityMall store home" className="inline-block">
            <Image
              src={infinityMallLogo.src}
              alt="Infinity Mall"
              width={1200}
              height={350}
              sizes="180px"
              className="h-auto w-45"
            />
          </Link>
          <p className="mt-4 font-[Georgia,serif] text-sm text-[#d0beb1] italic">A little squish. A little joy.</p>
        </div>
        <StoreSocial />
        <Link href="/" className="w-fit text-sm leading-relaxed text-[#d0beb1] no-underline hover:text-[#fff7e9] hover:underline hover:underline-offset-4 lg:justify-self-end">
          Back to Infinity Management Consultants
        </Link>
      </div>
    </footer>
  );
}
