"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";

const navLinkClassName =
  "relative flex cursor-pointer list-none items-center justify-between gap-1.5 px-1 py-3.5 text-sm font-semibold whitespace-nowrap no-underline hover:text-[#980e0d] min-[1200px]:justify-start min-[1200px]:px-0 min-[1200px]:py-3 [&::-webkit-details-marker]:hidden [&_svg]:text-[#76532e] [&_svg]:transition-transform [&_svg]:duration-160 [&_svg]:ease-[ease] motion-reduce:[&_svg]:transition-none";
const activeLinkClassName =
  "text-[#980e0d] after:absolute after:bottom-0 after:left-1 after:h-0.5 after:w-8 after:bg-(image:--brand-gold-gradient) after:content-[''] min-[1200px]:after:-right-2 min-[1200px]:after:-left-2 min-[1200px]:after:h-0.75 min-[1200px]:after:w-auto";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  {
    label: "Corporate Secretarial",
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

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      headerRef.current?.querySelectorAll("details[open]").forEach((item) => {
        item.removeAttribute("open");
        item.querySelector("summary")?.focus();
      });
      if (open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [open]);

  function closeMenus() {
    setOpen(false);
    headerRef.current
      ?.querySelectorAll("details[open]")
      .forEach((item) => item.removeAttribute("open"));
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
            src="/infinity-logo.png"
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
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`col-span-full items-stretch gap-4.5 pt-5 pb-1 min-[1200px]:flex min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:justify-between min-[1200px]:gap-6 min-[1200px]:p-0 ${open ? "flex flex-col" : "hidden"}`}
        >
          <ul className="m-0 flex w-full flex-1 list-none flex-col items-stretch gap-0 p-0 min-[1200px]:w-auto min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:justify-between min-[1200px]:gap-5 [&>li:last-child_ul]:left-auto [&>li:last-child_ul]:right-0">
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  {item.children ? (
                    <details className="relative [&[open]>summary_svg]:rotate-180" name="navbar-service">
                      <summary
                        className={`${navLinkClassName} ${active ? activeLinkClassName : ""}`}
                      >
                        {item.label}
                        <ChevronDown size={13} aria-hidden="true" />
                      </summary>
                      <ul className="static my-1.5 min-w-0 list-none rounded-[6px] border border-[#eee8e1] border-t-3 border-t-gold bg-[#fcfaf7] p-2 min-[1200px]:absolute min-[1200px]:top-[calc(100%+8px)] min-[1200px]:-left-4 min-[1200px]:m-0 min-[1200px]:min-w-60 min-[1200px]:bg-white min-[1200px]:shadow-[0_12px_28px_#291c1714] [&_a]:block [&_a]:rounded-[3px] [&_a]:px-3 [&_a]:py-2.75 [&_a]:text-[13px] [&_a]:no-underline [&_a:hover]:bg-[#faf5ef] [&_a:hover]:text-[#980e0d]">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={closeMenus}>
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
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
    </header>
  );
}

export default Navbar;
