
import infinityLogo from "@/assets/images/infinity-logo.png";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { officeAddress, officeMapsUrl } from "@/lib/office-location";

const services = [
  "Branding & Franchising",
  "Factory Setting-Up",
  "Financing",
  "Business English Training / Study Tour",
  "Incorporating Offshore Company",
];

export function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-[#2e1c19] text-[#f9f2e8] [&_a:focus-visible]:rounded-[3px] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-[#e7c79e] [&_a:focus-visible]:outline-offset-5">
      <div className="mx-auto max-w-360 px-12 max-[1000px]:px-6">
        <div className="flex items-center justify-between gap-10 border-b border-white/12 py-12 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-6 max-[600px]:py-9">
          <div>
            <p className="mb-3.5 text-[11px] font-semibold tracking-[0.15em] text-gold-light">LET’S MOVE FORWARD, TOGETHER</p>
            <h2 className="max-w-162.5 font-[Georgia,serif] text-[clamp(27px,3vw,38px)] leading-[1.25] font-normal tracking-[-0.02em] text-balance">Your next chapter starts with a conversation.</h2>
          </div>
          <a href="mailto:sec.imc@gmail.com" className="inline-flex shrink-0 items-center justify-center gap-7 rounded-[5px] border border-gold bg-gold-light px-6.25 py-3.75 text-sm font-semibold text-[#332019] no-underline hover:bg-[#fff0d8]">
            Let’s talk <ArrowRight size={19} aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-[1fr_0.85fr_1.2fr] gap-16 py-13 max-[1000px]:grid-cols-2 max-[1000px]:gap-10 max-[600px]:grid-cols-1 max-[600px]:gap-8 max-[600px]:py-9 [&_h3]:mb-6 [&_h3]:text-[13px] [&_h3]:font-semibold [&_h3]:text-[#fff6eb]">
          <div className="max-[1000px]:col-span-full max-[600px]:col-auto">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 font-[Georgia,serif] text-[26px] leading-[1.15] font-bold text-[#f4e3cb] no-underline max-[600px]:gap-3"
              aria-label="Infinity Management Consultants home"
            >
              <Image
                src={infinityLogo.src}
                alt="新英菲 Infinity"
                width={1413}
                height={1113}
                className="block h-auto w-28 shrink-0 rounded-[4px] bg-white p-1.5 max-[600px]:w-22"
              />
              <span className="block font-[Georgia,serif] text-[32px] leading-[1.25] font-bold max-[600px]:text-2xl">
                Management<br />Consultants
              </span>
            </Link>
            <p className="my-5.5 max-w-80 text-sm leading-[1.85] text-[#d0beb1] max-[1000px]:max-w-130">
              Practical guidance. Lasting partnerships. Supporting your business
              from its first steps to its next stage of growth.
            </p>
            <a className="inline-flex items-center gap-2.5 text-[13px] text-[#ead5ba] no-underline [overflow-wrap:anywhere] hover:text-[#fff7e9] hover:underline hover:underline-offset-4" href="mailto:sec.imc@gmail.com">
              <Mail size={16} aria-hidden="true" />
              sec.imc@gmail.com
            </a>
          </div>

          <nav className="[&_ul]:m-0 [&_ul]:grid [&_ul]:list-none [&_ul]:gap-4 [&_ul]:p-0 [&_a]:flex [&_a]:items-baseline [&_a]:justify-between [&_a]:gap-3.5 [&_a]:text-[13px] [&_a]:leading-[1.6] [&_a]:text-[#d0beb1] [&_a]:no-underline [&_a:hover]:text-[#fff7e9] [&_a:hover]:underline [&_a:hover]:underline-offset-4 [&_svg]:shrink-0 [&_svg]:text-[#bd9867] max-[600px]:[&_a]:justify-start" aria-label="Footer services">
            <h3>Business solutions</h3>
            <ul>
              {services.map((service) => (
                <li key={service}>
                  <Link href="/#services">
                    {service}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3>Where to find us</h3>
            <div className="mb-5.5 flex items-start gap-3 [&>svg]:mt-0.5 [&>svg]:shrink-0 [&>svg]:text-[#d8b783] [&_h4]:mb-2 [&_h4]:text-[13px] [&_h4]:font-medium [&_h4]:text-[#ead5ba] [&_address]:text-xs [&_address]:leading-[1.9] [&_address]:text-[#d0beb1] [&_address]:not-italic">
              <MapPin size={18} aria-hidden="true" />
              <div>
                <h4>Principal office · Kuching</h4>
                <address>
                  <a href={officeMapsUrl} className="no-underline hover:underline hover:underline-offset-4">
                    {officeAddress}, Malaysia
                  </a>
                </address>
              </div>
            </div>
            <div className="mb-5.5 flex items-start gap-3 [&>svg]:mt-0.5 [&>svg]:shrink-0 [&>svg]:text-[#d8b783] [&_h4]:mb-2 [&_h4]:text-[13px] [&_h4]:font-medium [&_h4]:text-[#ead5ba] [&_address]:text-xs [&_address]:leading-[1.9] [&_address]:text-[#d0beb1] [&_address]:not-italic">
              <MapPin size={18} aria-hidden="true" />
              <div>
                <h4>International office · Kuala Lumpur</h4>
                <address>
                  Level 23, NU Tower 2, Jalan Tun Sambanthan,
                  <br />
                  KL Sentral, 50470 Kuala Lumpur, Malaysia
                </address>
              </div>
            </div>
            <a className="mr-4 mb-2 inline-flex items-center gap-2.5 text-[13px] text-[#ead5ba] no-underline [overflow-wrap:anywhere] hover:text-[#fff7e9] hover:underline hover:underline-offset-4" href="tel:+6082265936">
              <Phone size={15} aria-hidden="true" />
              +60 82-265 936
            </a>
            <a className="mr-4 mb-2 inline-flex items-center gap-2.5 text-[13px] text-[#ead5ba] no-underline [overflow-wrap:anywhere] hover:text-[#fff7e9] hover:underline hover:underline-offset-4" href="tel:+6082428188">
              +60 82-428 188
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-white/12 py-6 text-[11px] leading-[1.7] text-[#c3afa1] [&_nav]:flex [&_nav]:flex-wrap [&_nav]:gap-6 [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1.25 [&_a]:no-underline [&_a:hover]:text-[#fff7e9] [&_a:hover]:underline [&_a:hover]:underline-offset-4 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-4 max-[600px]:[&_nav]:gap-5">
          <p>© 2026 Infinity Management Consultants. All rights reserved.</p>
          <nav aria-label="Footer navigation">
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <Link href="/resources">News & resources</Link>
            <a href="mailto:sec.imc@gmail.com">
              Contact us <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
