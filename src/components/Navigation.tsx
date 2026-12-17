"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import LogoMark from "./LogoMark";

const links = [
  { label: "Home", href: "/" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Products", href: "/products" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

// Underline grows in from the left on hover, and stays under the current page.
const linkClass =
  "relative inline-flex items-center pb-1 text-sm leading-5 font-medium text-body transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-moss after:transition-[width] after:duration-300 hover:text-ink hover:after:w-full aria-[current=page]:font-semibold aria-[current=page]:text-ink aria-[current=page]:after:w-full";

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-line bg-white/95 backdrop-blur-xl transition-shadow duration-300",
        scrolled && "shadow-[0_4px_40px_rgb(14_18_12/0.1)]"
      )}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-[72px] items-center justify-between">
          <Link href="/" onClick={close} aria-label="Akrynix Labs home" className="flex items-center gap-2.5">
            <LogoMark className="h-11 w-11" />
            <span className="bg-linear-to-r from-ink from-45% to-moss bg-clip-text text-lg font-bold uppercase tracking-[0.16em] text-transparent">
              Akrynix Labs
            </span>
          </Link>

          <nav aria-label="Main" className="ml-auto mr-9 hidden lg:block">
            <ul className="flex items-center gap-7">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={current(l.href)} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/contact"
            className="hidden h-11 items-center rounded-md bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-moss lg:inline-flex"
          >
            Start a project
          </Link>

          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span className={cn("block h-[1.5px] w-[22px] rounded bg-ink transition-transform duration-300", open && "translate-y-[6.5px] rotate-45")} />
            <span className={cn("block h-[1.5px] w-[22px] rounded bg-ink transition-opacity duration-300", open && "opacity-0")} />
            <span className={cn("block h-[1.5px] w-[22px] rounded bg-ink transition-transform duration-300", open && "-translate-y-[6.5px] -rotate-45")} />
          </button>
        </div>

        {/* Mobile menu slides open beneath the bar */}
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          inert={!open}
          className={cn(
            "grid transition-[grid-template-rows] duration-400 ease-out lg:hidden",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-0.5 border-t border-line pb-6 pt-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  aria-current={current(l.href)}
                  className="block rounded-md px-2.5 py-2.5 font-medium text-body transition-colors hover:bg-paper hover:text-ink aria-[current=page]:bg-paper aria-[current=page]:text-moss"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={close}
                className="mt-4 flex h-12 items-center justify-center rounded-md bg-ink font-semibold text-white"
              >
                Start a project
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
