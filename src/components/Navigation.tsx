"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { capabilities as areas } from "@/lib/capabilities";
import LogoMark from "./LogoMark";
import Icon from "./ui/Icon";

const capabilities = areas.map((c) => ({ label: c.title, href: `/capabilities#${c.id}`, icon: c.icon }));

const before = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];
const after = [
  { label: "Approach", href: "/approach" },
  { label: "Contact", href: "/contact" },
];

// Underline grows in from the left on hover, and stays under the current page.
const linkClass =
  "relative inline-flex items-center pb-1 text-sm leading-5 font-medium text-body transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-moss after:transition-[width] after:duration-300 hover:text-ink hover:after:w-full aria-[current=page]:font-semibold aria-[current=page]:text-ink aria-[current=page]:after:w-full";

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-3 w-3 transition-transform duration-300", className)} fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => {
    setOpen(false);
    setMenuOpen(false);
  };
  const current = (href: string) => (pathname === href ? "page" : undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setMenuOpen(false);
      }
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
          <Link href="/" onClick={close} className="flex items-center gap-2.5">
            <LogoMark className="h-11 w-11" />
            <span className="bg-linear-to-r from-ink from-45% to-moss bg-clip-text text-lg font-bold uppercase tracking-[0.16em] text-transparent">
              Akrynix Labs
            </span>
          </Link>

          <nav aria-label="Main" className="ml-auto mr-9 hidden lg:block">
            <ul className="flex items-center gap-7">
              {before.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={current(l.href)} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}

              {/* Dropdown: shows while hovered (pure CSS), and toggles on click, tap or Enter */}
              <li
                className="group relative"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
                }}
              >
                <button
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="capabilities-menu"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-current={pathname === "/capabilities" ? "page" : undefined}
                  className={cn(linkClass, "flex items-center gap-1.5")}
                >
                  Capabilities
                  <Chevron className={cn("group-hover:rotate-180", menuOpen && "rotate-180")} />
                </button>
                <div
                  id="capabilities-menu"
                  className={cn(
                    "absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-4 transition-all duration-200",
                    menuOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-2 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                  )}
                >
                  <div className="grid gap-0.5 rounded-lg border border-line bg-white p-3 shadow-[0_24px_72px_rgb(14_18_12/0.15)]">
                    {capabilities.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={close}
                        className="group/item flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-body transition-colors hover:bg-paper hover:text-ink"
                      >
                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-md bg-paper text-moss transition-colors group-hover/item:bg-lime/30">
                          <Icon d={c.icon} />
                        </span>
                        {c.label}
                      </Link>
                    ))}
                    <Link
                      href="/capabilities"
                      onClick={close}
                      className="mt-1 border-t border-line px-3 pb-1 pt-3 text-sm font-semibold text-moss hover:underline"
                    >
                      All capabilities
                    </Link>
                  </div>
                </div>
              </li>

              {after.map((l) => (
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
              {before.map((l) => (
                <MobileLink key={l.href} {...l} current={current(l.href)} onClick={close} />
              ))}
              <button
                type="button"
                aria-expanded={mobileSub}
                aria-controls="mobile-capabilities"
                onClick={() => setMobileSub((v) => !v)}
                className="flex items-center justify-between rounded-md px-2.5 py-2.5 text-left font-medium text-body hover:bg-paper hover:text-ink"
              >
                Capabilities
                <Chevron className={cn(mobileSub && "rotate-180")} />
              </button>
              <div id="mobile-capabilities" hidden={!mobileSub} className="ml-2 border-l-2 border-line pl-4">
                {capabilities.map((c) => (
                  <MobileLink key={c.href} {...c} small onClick={close} />
                ))}
                <MobileLink label="All capabilities" href="/capabilities" small onClick={close} />
              </div>
              {after.map((l) => (
                <MobileLink key={l.href} {...l} current={current(l.href)} onClick={close} />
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

function MobileLink({
  label,
  href,
  current,
  small,
  onClick,
}: {
  label: string;
  href: string;
  current?: "page";
  small?: boolean;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={current}
      className={cn(
        "block rounded-md px-2.5 py-2.5 font-medium transition-colors hover:bg-paper hover:text-ink aria-[current=page]:bg-paper aria-[current=page]:text-moss",
        small ? "text-sm text-body" : "text-body"
      )}
    >
      {label}
    </Link>
  );
}
