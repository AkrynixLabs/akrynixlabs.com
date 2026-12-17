import Link from "next/link";

import ContactForm from "@/components/ContactForm";
import HeroSlider from "@/components/HeroSlider";
import Layout from "@/components/layout";
import Photo from "@/components/Photo";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { arrowRight } from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import Stat from "@/components/ui/Stat";
import { capabilities } from "@/lib/capabilities";
import { cn } from "@/lib/cn";
import type { PhotoName } from "@/lib/photos";

const paths: { label: string; title: string; link: string; href: string; photo: PhotoName; position?: string }[] = [
  { label: "About us", title: "Meet the lab", link: "Read our story", href: "/about", photo: "meetingRoom", position: "object-[72%_85%]" },
  { label: "Capabilities", title: "What we build", link: "Explore capabilities", href: "/capabilities", photo: "hackathon", position: "object-[60%_50%]" },
  { label: "Approach", title: "How we work", link: "See our process", href: "/approach", photo: "wireframes", position: "object-[62%_50%]" },
  { label: "Contact", title: "Start a project", link: "Talk to us", href: "/contact", photo: "colleagues", position: "object-[68%_50%]" },
];

const steps = [
  { title: "Discovery", desc: "Clarify goals, constraints, risk, and how success is measured." },
  { title: "Architecture", desc: "Settle boundaries, data flow, and key decisions early." },
  { title: "Build", desc: "Deliver in increments, with quality and performance checks." },
  { title: "Operate", desc: "Monitor, respond, and keep improving after launch." },
];

const engagements = [
  {
    title: "System review",
    desc: "A one to two week look at your architecture, code, deployment, and reliability, with a clear improvement plan.",
    tone: "bg-ink text-white",
    link: "text-lime",
  },
  {
    title: "Build partnership",
    desc: "We design and build the system with you: milestones, weekly updates, and a production-grade handoff.",
    tone: "bg-moss text-white",
    link: "text-lime-bright",
  },
  {
    title: "Retainer",
    desc: "Monthly engineering time for reliability work, new features, and advice when you need it.",
    tone: "bg-lime text-ink",
    link: "text-ink",
  },
];

const nextSteps = [
  "We reply within 24–48 hours.",
  "If it helps, we set up a short call to understand your goals.",
  "You get a clear next step: a review, a plan, or a proposal.",
];

export default function Home() {
  return (
    <Layout>
      <HeroSlider />

      {/* Overview */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">
              A systems engineering lab for growing teams
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
              Akrynix Labs designs, builds, and runs the systems behind your
              product: the website your customers see, the tools your team uses,
              and the cloud they run on.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-body">
              We treat technology as something that keeps changing, so we build
              for clarity and room to grow, not a launch-day snapshot.
            </p>
            <Link href="/about" className="mt-8 inline-block rounded-md">
              <Button variant="secondary">More about us</Button>
            </Link>
          </div>
          <Photo
            name="conversation"
            sizes="(min-width: 1024px) 38rem, 100vw"
            position="object-[60%_50%]"
            className="aspect-[4/3] rounded-lg"
          />
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 md:grid-cols-4">
          <Stat label="Delivery" value="Milestone-based" />
          <Stat label="Build" value="Product-grade" />
          <Stat label="Focus" value="Reliability" />
          <Stat label="Scale" value="Cloud-ready" />
        </div>
      </Section>

      {/* Services grid */}
      <Section tone="muted">
        <Eyebrow>Our capabilities</Eyebrow>
        <div className="grid items-end gap-6 md:grid-cols-2 md:gap-16">
          <h2 className="display text-4xl md:text-5xl">
            One lab for the whole system
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-body">
            From the first sketch to the system running in production, each part
            is built to be easy to change, observe, and operate.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c.id} className="flex">
              <Link
                href={`/capabilities#${c.id}`}
                className="group flex w-full flex-col bg-white p-7 transition-colors hover:bg-paper focus-visible:-outline-offset-4 md:p-8"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-paper text-moss transition-colors group-hover:bg-lime/40">
                  <Icon d={c.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {c.services.join("  |  ")}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 self-start border-b-2 border-ink pt-6 pb-0.5 text-sm font-semibold transition-colors group-hover:border-moss group-hover:text-moss">
                  Learn more
                  <Icon d={arrowRight} className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
          <li className="flex">
            <Link
              href="/contact"
              className="group on-dark flex w-full flex-col bg-ink p-7 text-white focus-visible:-outline-offset-4 md:p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight">Not sure where to start?</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Tell us what you have today. We’ll suggest the simplest next step.
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 self-start border-b-2 border-lime pt-6 pb-0.5 text-sm font-semibold text-lime">
                Ask for a system review
                <Icon d={arrowRight} className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        </ul>
      </Section>

      {/* Find what you need: photo cards */}
      <Section>
        <Eyebrow>Find what matters to you</Eyebrow>
        <h2 className="display text-4xl md:text-5xl">What are you looking for?</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
          Pick a starting point and we’ll take you to the right page.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="group on-dark relative isolate flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-lg p-6 text-white"
              >
                <Photo
                  name={p.photo}
                  sizes="(min-width: 1024px) 19rem, (min-width: 640px) 50vw, 100vw"
                  position={p.position}
                  className="absolute! inset-0 -z-20 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/70 via-ink/10 via-45% to-ink/85" />
                <div>
                  <p className="text-sm font-semibold text-lime">{p.label}</p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-tight">{p.title}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 self-start border-b-2 border-lime pb-0.5 text-sm font-semibold">
                  {p.link}
                  <Icon d={arrowRight} className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* How we work: heading left, linked list right */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow tone="dark">How we work</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">From first call to production</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
              Four clear stages, with progress you can see at every milestone and
              no surprises at handoff.
            </p>
            <Link href="/approach" className="mt-8 inline-block rounded-md">
              <Button variant="accent">See our approach</Button>
            </Link>
          </div>
          <ol className="border-t border-white/20">
            {steps.map((s, i) => (
              <li key={s.title} className="border-b border-white/20">
                <Link
                  href="/approach"
                  className="group flex items-start gap-5 py-6 transition-colors hover:text-lime md:gap-8"
                >
                  <span className="w-8 pt-0.5 text-sm font-semibold text-lime">0{i + 1}</span>
                  <span className="grow">
                    <span className="block text-xl font-semibold tracking-tight">{s.title}</span>
                    <span className="mt-1 block leading-relaxed text-white/70">{s.desc}</span>
                  </span>
                  <Icon d={arrowRight} className="mt-1 h-5 w-5 flex-none text-lime transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Ways to work together: three solid blocks */}
      <Section>
        <Eyebrow>Working together</Eyebrow>
        <h2 className="display text-4xl md:text-5xl">Three ways to work with us</h2>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {engagements.map((e) => (
            <li key={e.title}>
              <Link
                href="/contact"
                className={cn("group flex h-full min-h-64 flex-col rounded-lg p-8", e.tone, e.tone.includes("text-white") && "on-dark")}
              >
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{e.title}</h3>
                <p className="mt-4 leading-relaxed opacity-85">{e.desc}</p>
                <span className={cn("mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold", e.link)}>
                  Ask about this
                  <Icon d={arrowRight} className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Let's connect: the form right on the home page */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <Eyebrow>Have a question?</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">Let’s talk about your system</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-body">
              Building something new or fixing something that already exists?
              Send us a note and we’ll get back to you.
            </p>
            <ol className="mt-10 grid gap-5">
              {nextSteps.map((s, i) => (
                <li key={s} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-ink text-sm font-semibold text-lime">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed text-body">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-body">
              Prefer email?{" "}
              <a
                href="mailto:contact@akrynixlabs.com"
                className="font-semibold text-ink underline decoration-moss decoration-2 underline-offset-4 hover:text-moss"
              >
                contact@akrynixlabs.com
              </a>
            </p>
          </div>
          <div className="rounded-lg border border-line bg-white p-6 shadow-[0_20px_60px_rgb(14_18_12/0.06)] sm:p-10">
            <ContactForm />
          </div>
        </div>
      </Section>
    </Layout>
  );
}
