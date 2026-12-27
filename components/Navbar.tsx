"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SERVICE_LINKS, SITE } from "@/lib/site";
import { pushEvent } from "@/lib/tracking";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-md backdrop-blur"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <nav className="container-site flex h-20 items-center justify-between" aria-label="Main">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0" aria-label="Ignition Autocare home">
          <img
            src="/images/logo-full.webp"
            alt="Ignition Autocare – MOT, Tyres, Autocare"
            width={600}
            height={331}
            className="h-14 w-auto sm:h-16"
          />
        </Link>

        {/* Bosch badge. Below xl only three items are visible (logo, badge, menu
            button), so justify-between would float the badge to the middle; mr-auto
            keeps it beside the logo and pushes the menu button to the right edge. */}
        <Link
          href="/bosch-approved"
          className="mr-auto ml-3 flex flex-col items-center border-l border-ink-900/10 pl-3 xl:mr-0"
        >
          <img
            src="/images/bosch-logo.png"
            alt="Bosch Approved Garage"
            className="h-6 w-auto sm:h-7"
          />
          <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-widest text-ink-400">Approved Garage</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-0.5 xl:flex">
          <Link
            href="/"
            className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-brand-50 hover:text-brand-600 ${
              isActive("/") ? "text-brand-600" : "text-ink-700"
            }`}
          >
            Home
          </Link>

          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((o) => !o)}
              className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-brand-50 hover:text-brand-600 ${
                SERVICE_LINKS.some((s) => isActive(s.href)) ? "text-brand-600" : "text-ink-700"
              }`}
            >
              Services
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full w-64 rounded-2xl border border-ink-900/5 bg-white p-2 shadow-card-hover"
                >
                  {SERVICE_LINKS.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => pushEvent("service_click", { service_name: s.label, click_location: "menu", destination: s.href })}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-brand-50 hover:text-brand-600 ${
                        isActive(s.href) ? "text-brand-600" : "text-ink-700"
                      }`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.filter((l) => !l.mobileOnly).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-brand-50 hover:text-brand-600 ${
                isActive(l.href) ? "text-brand-600" : "text-ink-700"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 xl:flex">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-1.5 rounded-full border border-ink-900/10 px-4 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:border-brand-300 hover:text-brand-600"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
            </svg>
            {SITE.phone}
          </a>
          <Link href="/book" className="btn-primary px-5 py-2.5 text-sm">
            Book Online
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-900 transition-colors hover:bg-brand-50 xl:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <div className="relative h-5 w-6">
            <span
              className={`absolute left-0 top-0 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                mobileOpen ? "top-2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                mobileOpen ? "top-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-ink-900/5 bg-white shadow-lg xl:hidden"
          >
            <div className="container-site flex max-h-[calc(100vh-5rem)] flex-col gap-1 overflow-y-auto py-4">
              <Link href="/" className="rounded-xl px-4 py-3 text-base font-semibold text-ink-700 hover:bg-brand-50 hover:text-brand-600">
                Home
              </Link>

              {/*
                The chevron alone sat at the far right edge and didn't read as
                tappable, so customers weren't finding the service list. Labelled
                explicitly, with a count and a circled chevron as the affordance.
              */}
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((o) => !o)}
                className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors ${
                  mobileServicesOpen ? "bg-brand-50" : "hover:bg-brand-50"
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base font-semibold text-ink-700">
                    Services We Offer
                  </span>
                  <span className="mt-0.5 text-xs font-medium text-ink-500">
                    {mobileServicesOpen
                      ? "Tap to hide"
                      : `Tap to see all ${SERVICE_LINKS.length}`}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`h-5 w-5 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </button>
              <AnimatePresence>
                {mobileServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="grid grid-cols-2 gap-1 px-2 pb-2">
                      {SERVICE_LINKS.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          onClick={() => pushEvent("service_click", { service_name: s.label, click_location: "menu", destination: s.href })}
                          className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-500 hover:bg-brand-50 hover:text-brand-600"
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-ink-700 hover:bg-brand-50 hover:text-brand-600"
                >
                  {l.label}
                </Link>
              ))}

              <div className="mt-3 flex flex-col gap-2 border-t border-ink-900/5 pt-3">
                <Link href="/book" className="btn-primary w-full text-center">
                  Book Online
                </Link>
                <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 rounded-xl border border-ink-900/10 px-4 py-3 text-sm font-semibold text-ink-700">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                  </svg>
                  Call {SITE.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
