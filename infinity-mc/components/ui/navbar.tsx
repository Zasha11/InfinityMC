"use client";

import infinityLogo from "@/assets/images/infinity-logo.png";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Building2, Calculator, ChevronDown, Fingerprint, Globe2, Landmark, Mail, Menu, Phone, X } from "lucide-react";

const navLinkClassName =
  "relative flex cursor-pointer list-none items-center justify-between gap-1.5 px-1 py-3.5 text-sm font-semibold whitespace-nowrap no-underline hover:text-[#980e0d] min-[1200px]:justify-start min-[1200px]:px-0 min-[1200px]:py-3 [&::-webkit-details-marker]:hidden [&_svg]:text-[#76532e] [&_svg]:transition-transform [&_svg]:duration-160 [&_svg]:ease-[ease] motion-reduce:[&_svg]:transition-none";
const activeLinkClassName =
  "text-[#980e0d] after:absolute after:bottom-0 after:left-1 after:h-0.5 after:w-8 after:bg-(image:--brand-gold-gradient) after:content-[''] min-[1200px]:after:-right-2 min-[1200px]:after:-left-2 min-[1200px]:after:h-0.75 min-[1200px]:after:w-auto";

const serviceCategories = [
  {
    label: "Corporate Secretarial",
    description: "Set up, manage and structure your business with confidence.",
    icon: Building2,
    href: "/services/corporate-secretarial",
    children: [
      {
        label: "Register your Business",
        href: "/services/corporate-secretarial/register-business",
      },
      {
        label: "Incorporate your Company",
        href: "/services/corporate-secretarial/incorporate-company",
      },
      {
        label: "Restructure your Company",
        href: "/services/corporate-secretarial/restructure-company",
      },
      {
        label: "Start a Franchise Business",
        href: "/services/corporate-secretarial/franchise-business",
      },
      {
        label: "Dissolve a Business",
        href: "/services/corporate-secretarial/dissolve-business",
      },
      {
        label: "Search Other Company",
        href: "/services/corporate-secretarial/company-search",
      },
    ],
  },
  {
    label: "Accounts & Taxation",
    description: "Keep your finances organised and your tax obligations on track.",
    icon: Calculator,
    href: "/services/accounts-taxation",
    children: [
      {
        label: "Update your Accounts",
        href: "/services/accounts-taxation/update-accounts",
      },
      {
        label: "Submit your Tax Return",
        href: "/services/accounts-taxation/tax-return",
      },
      {
        label: "Set an Accounting System",
        href: "/services/accounts-taxation/accounting-system",
      },
      {
        label: "Set a Stock Control System",
        href: "/services/accounts-taxation/stock-control",
      },
    ],
  },
  {
    label: "Intellectual Property",
    description: "Build your brand and protect the ideas behind your business.",
    icon: Fingerprint,
    href: "/services/intellectual-property",
    children: [
      {
        label: "Design your Logo",
        href: "/services/intellectual-property/logo-design",
      },
      {
        label: "Register your Trademark",
        href: "/services/intellectual-property/trademark",
      },
      {
        label: "Register your Copyright",
        href: "/services/intellectual-property/copyright",
      },
      {
        label: "Register your Patent & Others",
        href: "/services/intellectual-property/patent",
      },
      {
        label: "Prepare to be Franchisor",
        href: "/services/intellectual-property/franchisor",
      },
    ],
  },
  {
    label: "Loan & Licensing",
    description: "Explore funding and get the registrations your business needs.",
    icon: Landmark,
    href: "/services/loan-licensing",
    children: [
      {
        label: "Get a Company Loan",
        href: "/services/loan-licensing/company-loan",
      },
      { label: "Get a SME Grant", href: "/services/loan-licensing/sme-grant" },
      {
        label: "Business Licenses",
        href: "/services/loan-licensing/business-licenses",
      },
      {
        label: "Government Registration",
        href: "/services/loan-licensing/government-registration",
      },
    ],
  },
  {
    label: "International Services",
    description: "Explore opportunities and establish your presence in Malaysia.",
    icon: Globe2,
    href: "/services/international",
    children: [
      {
        label: "Doing Business in Malaysia",
        href: "/services/international/doing-business-malaysia",
      },
      {
        label: "Register a Malaysia Company",
        href: "/services/international/malaysia-company",
      },
      {
        label: "Register a Foreign Branch",
        href: "/services/international/foreign-branch",
      },
      {
        label: "Manufacturing in Sarawak",
        href: "/services/international/manufacturing-sarawak",
      },
      {
        label: "SCORE Investments",
        href: "/services/international/score-investments",
      },
      {
        label: "Malaysia My 2nd Home",
        href: "/services/international/malaysia-my-second-home",
      },
    ],
  },
];

const navigation = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services", children: serviceCategories },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const servicesToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesToggleRef.current?.focus();
        return;
      }
      if (open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", dismiss);
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismissOutside);
    };
  }, [open, servicesOpen]);

  function closeMenus() {
    setOpen(false);
    setServicesOpen(false);
  }

  return (
    <header className="relative z-30 shrink-0 border-b-2 border-gold-border bg-white text-[#291c17] [&_:is(a,button,summary):focus-visible]:rounded-[3px] [&_:is(a,button,summary):focus-visible]:outline-3 [&_:is(a,button,summary):focus-visible]:outline-[#b38a48] [&_:is(a,button,summary):focus-visible]:outline-offset-5" ref={headerRef}>
      <div className="mx-auto grid min-h-23 max-w-360 grid-cols-[auto_1fr] items-center gap-x-6 px-6 py-4 min-[1200px]:min-h-31 min-[1200px]:gap-x-10 min-[1200px]:gap-y-5.5 min-[1200px]:px-12 max-[399px]:gap-x-3 max-[399px]:px-4">
        <Link
          href="/"
          className="flex w-fit items-center gap-3 no-underline min-[1200px]:gap-4.5"
          onClick={closeMenus}
          aria-label="Infinity Management Consultants home"
        >
          <Image
            src={infinityLogo.src}
            alt="新英菲 Infinity"
            width={1413}
            height={1113}
            className="block h-auto w-22 shrink-0 min-[1200px]:w-28"
          />
          <span className="max-w-45 font-[Georgia,serif] text-lg leading-[1.25] font-bold text-[#76532e] min-[1200px]:text-[21px] max-[399px]:text-base">
            Management<br />Consultants
          </span>
        </Link>

        <div className="hidden items-center justify-end gap-5.5 text-xs font-semibold min-[1200px]:flex">
          <span className="text-[#980e0d]">EN</span>
          <span className="inline-flex items-center gap-2.5 border-l border-[#e4ded7] pl-5.5 no-underline [&_svg]:text-gold-dark">
            <Phone size={15} aria-hidden="true" />
            +60 82-XXX XXX
          </span>
          <a
            className="inline-flex items-center gap-2.5 border-l border-[#e4ded7] pl-5.5 no-underline [&_svg]:text-gold-dark"
            href="mailto:info@imconsultants.com.my"
          >
            <Mail size={16} aria-hidden="true" />
            info@imconsultants.com.my
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 cursor-pointer place-items-center justify-self-end rounded-[5px] border border-[#e4ded7] bg-white text-[#980e0d] min-[1200px]:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => {
            setOpen(!open);
            if (open) setServicesOpen(false);
          }}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`col-span-full items-stretch gap-4.5 pt-5 pb-1 min-[1200px]:flex min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:justify-between min-[1200px]:gap-6 min-[1200px]:p-0 ${open ? "flex flex-col" : "hidden"}`}
        >
          <ul className="m-0 flex w-full flex-1 list-none flex-col items-stretch gap-0 p-0 min-[1200px]:w-auto min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:justify-start min-[1200px]:gap-8">
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  {item.children ? (
                    <button
                      ref={servicesToggleRef}
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-panel"
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className={`${navLinkClassName} w-full ${active ? activeLinkClassName : ""}`}
                    >
                      {item.label}
                      <ChevronDown size={13} className={servicesOpen ? "rotate-180" : ""} aria-hidden="true" />
                    </button>

                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`${navLinkClassName} ${active ? activeLinkClassName : ""}`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <Link href="/contact" className="inline-flex items-center justify-center gap-3.5 self-start rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-5.5 py-3 text-[13px] font-semibold whitespace-nowrap text-white no-underline shadow-[inset_0_1px_0_#ffffff25] hover:bg-none hover:bg-[#7c0a09] min-[1200px]:self-auto min-[1200px]:px-5 min-[1200px]:py-2.5 min-[1200px]:text-sm" onClick={closeMenus}>
            Enquire Now
            <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </nav>
      </div>
      <div
        id="services-panel"
        inert={!servicesOpen}
        aria-hidden={!servicesOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-350 ease-in-out motion-reduce:transition-none ${servicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <section aria-label="Our services" className="border-t-3 border-t-gold bg-white">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#eee8e1] bg-[#fcfaf7] px-6 py-5 min-[1200px]:px-12 min-[1200px]:py-6">
              <div>
                <p className="mb-2 text-[10px] font-semibold tracking-[0.18em] text-[#76532e]">HOW WE CAN HELP</p>
                <h2 className="font-[Georgia,serif] text-2xl leading-tight text-[#291c17] min-[1200px]:text-3xl">Support for every stage of your business.</h2>
              </div>
              <Link href="/contact" onClick={closeMenus} className="inline-flex items-center gap-2 text-sm font-semibold text-[#980e0d] no-underline hover:underline hover:underline-offset-4">
                Talk to our team <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ul className="m-0 grid list-none gap-7 px-6 py-7 min-[600px]:grid-cols-2 min-[1200px]:grid-cols-5 min-[1200px]:gap-6 min-[1200px]:px-12 min-[1200px]:py-8">
              {serviceCategories.map((child) => (
                <li key={child.href}>
                  <child.icon size={24} className="mb-4 text-[#98733e]" aria-hidden="true" />
                  <h3 className="mb-2 text-sm font-bold text-[#76532e]">{child.label}</h3>
                  <p className="mb-4 text-xs leading-relaxed text-[#76675e]">{child.description}</p>
                  <ul className="m-0 grid list-none gap-1 border-t border-[#eee8e1] pt-3">
                    {child.children.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          onClick={closeMenus}
                          aria-current={pathname === service.href ? "page" : undefined}
                          className="group -mx-2 flex items-start justify-between gap-2 rounded px-2 py-2 text-[13px] leading-relaxed no-underline transition-colors hover:bg-[#faf5ef] hover:text-[#980e0d] aria-[current=page]:bg-[#faf5ef] aria-[current=page]:text-[#980e0d] motion-reduce:transition-none"
                        >
                          {service.label}
                          <ArrowRight size={13} className="mt-1 shrink-0 text-[#98733e] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
