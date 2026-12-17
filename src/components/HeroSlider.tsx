"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import type { PhotoName } from "@/lib/photos";
import Photo from "./Photo";
import Container from "./ui/Container";

/** Each slide tells one part of the story, over a photo cropped to keep its people in view. */
const slides: {
  photo: PhotoName;
  position: string;
  label: string;
  title: string;
  desc: string;
  cta: { label: string; href: string };
}[] = [
  {
    photo: "labBench",
    position: "object-[58%_50%]",
    label: "Systems engineering",
    title: "Digital systems, engineered to last.",
    desc: "We design, build, and operate secure web platforms and cloud infrastructure, using AI where it truly helps.",
    cta: { label: "Book a consultation", href: "/contact" },
  },
  {
    photo: "earthAtNight",
    position: "object-[30%_50%]",
    label: "Responsible AI",
    title: "AI that earns its place in your product.",
    desc: "We add AI where it genuinely helps, with your data kept private, outputs evaluated, and people in control.",
    cta: { label: "See how we build", href: "/capabilities#approach" },
  },
  {
    photo: "overheadDesk",
    position: "object-center",
    label: "Web platforms",
    title: "Products your users and your team can rely on.",
    desc: "Sites, dashboards, portals, and internal tools with security, performance, and accessibility built in.",
    cta: { label: "Explore web platforms", href: "/capabilities#web" },
  },
  {
    photo: "networkSwitch",
    position: "object-[70%_50%]",
    label: "Cloud & DevOps",
    title: "Infrastructure that holds up under real traffic.",
    desc: "Pipelines with security checks, hardened environments, and monitoring, so a release is routine rather than risky.",
    cta: { label: "Explore cloud & DevOps", href: "/capabilities#cloud" },
  },
  {
    photo: "circuitGlow",
    position: "object-[60%_50%]",
    label: "Systems architecture",
    title: "Clear structure today, fewer rewrites tomorrow.",
    desc: "Boundaries, data flow, and key decisions settled early, so the system stays easy to change.",
    cta: { label: "Explore architecture", href: "/capabilities#architecture" },
  },
  {
    photo: "networkNodes",
    position: "object-[65%_50%]",
    label: "Security",
    title: "Security built into every layer, not bolted on.",
    desc: "Threat modelling, least-privilege access, and security monitoring across every system we build and run.",
    cta: { label: "See how we secure systems", href: "/capabilities#operations" },
  },
  {
    photo: "hardDrive",
    position: "object-[60%_50%]",
    label: "Technical consulting",
    title: "A second pair of eyes on your system.",
    desc: "Architecture reviews, security audits, and AI readiness checks that help your team move faster with fewer surprises.",
    cta: { label: "Request a system review", href: "/contact" },
  },
];

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia(MOTION_QUERY).matches;
}

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  // Respect "reduce motion": start paused, though the visitor can still press play.
  const reduceMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduceMotion;
  const next = () => setActive((a) => (a + 1) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Akrynix Labs highlights"
      className="on-dark relative isolate flex min-h-svh flex-col justify-end bg-ink text-white"
    >
      <h1 className="sr-only">Akrynix Labs, a technology and systems engineering lab</h1>

      <div className="absolute inset-0 -z-20 overflow-hidden">
        {slides.map((s, i) => (
          <div
            key={s.photo}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none",
              i === active ? "opacity-100" : "opacity-0"
            )}
          >
            <Photo
              name={s.photo}
              priority={i === 0}
              sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
              position={s.position}
              className={cn("absolute! inset-0", i === active && playing && "slow-zoom")}
            />
          </div>
        ))}
      </div>
      <div className="hero-shade absolute inset-0 -z-10" />

      <Container className="w-full pb-10 pt-36 md:pb-14">
        {/* All slides share one grid cell, so the hero never jumps in height */}
        <div className="grid">
          {slides.map((s, i) => (
            <div
              key={s.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              inert={i !== active}
              className={cn(
                "[grid-area:1/1] self-end transition-[opacity,visibility,translate] duration-700 motion-reduce:transition-none",
                i === active ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
              )}
            >
              <p className="flex items-center gap-2.5 text-sm font-semibold text-lime">
                <span aria-hidden="true" className="h-0.5 w-6 bg-current" />
                {s.label}
              </p>
              <h2 className="display mt-5 max-w-4xl text-[clamp(2.6rem,5.6vw,5rem)] font-bold">
                {s.title}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{s.desc}</p>
              <Link
                href={s.cta.href}
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-lime px-6 py-3 font-semibold text-ink transition-colors hover:bg-lime-bright"
              >
                {s.cta.label}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/30"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13l10.5-6.5z" />}
            </svg>
          </button>
          <div className="flex gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show slide ${i + 1}: ${s.label}`}
                aria-current={i === active}
                className="group flex h-9 items-center"
              >
                <span className="block h-1 w-7 overflow-hidden rounded-sm bg-white/30 transition-colors group-hover:bg-white/50 sm:w-12">
                  {/* The bar fills while a slide is shown; when it is full the next slide comes in */}
                  {i === active && (
                    <span
                      key={active}
                      onAnimationEnd={next}
                      className={cn(
                        "hero-progress block h-full bg-lime",
                        !playing && "[animation-play-state:paused]"
                      )}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
