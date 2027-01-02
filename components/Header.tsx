"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { menuGroups, navLinks, roofAreas, site } from "@/lib/site";

function ChevronDown() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down h-4 w-4" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-4 w-4" aria-hidden="true">
      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu h-8 w-8" aria-hidden="true">
      <path d="M4 5h16" />
      <path d="M4 12h16" />
      <path d="M4 19h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-8 w-8" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

const quoteButton =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap px-4 py-3 font-display text-xl xl:px-6 uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-accent text-accent-foreground shadow-block-blue";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Roof town pages live under /services but belong to the Areas tab.
  const onTownPage = pathname.startsWith("/services/roof-cleaning/");
  const isActive = (to: string) => {
    if (to === "/") return pathname === "/";
    if (to === "/areas") return pathname === to || onTownPage;
    if (to === "/services" && onTownPage) return false;
    return pathname === to || pathname.startsWith(`${to}/`);
  };
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-accent bg-ink">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
          <Image src="/media/washzilla-logo.png" alt="Washzilla Exterior Pressure Washing" width="180" height="60" className="h-12 w-auto md:h-14" />
        </Link>
        <nav className="hidden items-center gap-3 whitespace-nowrap lg:flex xl:gap-6">
          {navLinks.map((link) =>
            link.to === "/areas" ? (
              <div key={link.to} className="group relative">
                <Link
                  className={`flex items-center gap-1 font-display text-base uppercase tracking-wide text-foreground xl:text-lg transition-colors hover:text-primary${isActive(link.to) ? " text-primary" : ""}`}
                  href="/areas"
                >
                  Areas
                  <ChevronDown />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[30rem] -translate-x-1/2 pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="grid grid-cols-2 border-4 border-primary bg-ink shadow-block">
                    <p className="col-span-2 border-b border-border px-5 py-3 font-display uppercase text-primary">Roof cleaning in</p>
                    {roofAreas.map((a) => (
                      <Link
                        key={a.href}
                        className="block border-b border-border px-5 py-3 font-display uppercase last:border-0 hover:bg-accent hover:text-accent-foreground"
                        href={a.href}
                      >
                        {a.town}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : link.to === "/services" ? (
              <div key={link.to} className="group relative">
                <Link
                  className={`flex items-center gap-1 font-display text-base uppercase tracking-wide text-foreground xl:text-lg transition-colors hover:text-primary${isActive(link.to) ? " text-primary" : ""}`}
                  href="/services"
                >
                  Services
                  <ChevronDown />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[36rem] -translate-x-1/2 whitespace-normal pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="grid grid-cols-2 border-4 border-primary bg-ink shadow-block">
                    {menuGroups.map((group) => (
                      <div key={group.heading}>
                        <p className="border-b border-border px-5 py-3 font-display uppercase text-primary">{group.heading}</p>
                        {group.items.map((s) => (
                          <Link
                            key={s.slug}
                            className="block border-b border-border px-5 py-3 font-display uppercase hover:bg-accent hover:text-accent-foreground"
                            href={`/services/${s.slug}`}
                          >
                            {s.name}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.to}
                className={`font-display text-base uppercase tracking-wide text-foreground xl:text-lg transition-colors hover:text-primary${isActive(link.to) ? " text-primary" : ""}`}
                href={link.to}
                aria-current={isActive(link.to) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
        <div className="hidden items-center gap-3 whitespace-nowrap lg:flex">
          <a href={site.phoneHref} className="flex items-center gap-2 font-bold text-primary">
            <PhoneIcon />
            {site.phone}
          </a>
          <Link className={quoteButton} href="/contact">
            Free Quote
          </Link>
        </div>
        <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-ink/70 transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <nav
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[85%] max-w-sm flex-col gap-1 overflow-y-auto border-l-4 border-accent bg-ink px-6 pb-8 pt-20 transition-transform duration-300 lg:hidden ${open ? "translate-x-0" : "translate-x-full"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <button className="absolute right-4 top-4" aria-label="Close menu" onClick={close}>
          <CloseIcon />
        </button>
        {navLinks.map((link) => (
          <div key={link.to}>
            <Link className="block py-2 font-display text-2xl uppercase" href={link.to} onClick={close}>
              {link.label}
            </Link>
            {link.to === "/areas" &&
              roofAreas.map((a) => (
                <Link key={a.href} className="block py-1 pl-4 font-display text-lg uppercase text-primary" href={a.href} onClick={close}>
                  Roof Cleaning {a.town}
                </Link>
              ))}
            {link.to === "/services" &&
              menuGroups.map((group) => (
                <div key={group.heading}>
                  <p className="py-1 pl-4 font-display text-lg uppercase text-accent">{group.heading}</p>
                  {group.items.map((s) => (
                    <Link
                      key={s.slug}
                      className="block py-1 pl-8 font-display text-lg uppercase text-primary"
                      href={`/services/${s.slug}`}
                      onClick={close}
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              ))}
          </div>
        ))}
        <Link className={quoteButton} href="/contact" onClick={close}>
          Free Quote
        </Link>
      </nav>
    </header>
  );
}
