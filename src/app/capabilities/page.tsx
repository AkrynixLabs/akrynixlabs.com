import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import Layout from "@/components/layout";
import Photo from "@/components/Photo";
import { cn } from "@/lib/cn";
import type { CapabilityId } from "@/lib/photos";
import Link from "next/link";

import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Mini from "@/components/ui/Mini";
import BulletList from "@/components/ui/BulletList";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Explore Akrynix Labs’ engineering capabilities across web platforms, cloud infrastructure, DevOps, and systems architecture.",
};

const capabilityAreas: {
  id: CapabilityId;
  title: string;
  desc: string;
  bullets: string[];
}[] = [
  {
    title: "Web platforms",
    desc:
      "Product-grade web systems: marketing sites, dashboards, portals, internal tools, and APIs built for performance and long-term maintainability.",
    bullets: [
      "Next.js / React architecture and component systems",
      "Performance, accessibility, and SEO best practices",
      "Internal tools, admin panels, and data-driven UIs",
      "API integration and secure auth patterns",
    ],
    id: "web",
  },
  {
    title: "Systems architecture",
    desc:
      "Clear boundaries, pragmatic patterns, and scalable foundations that reduce rewrite cycles and improve long-term velocity.",
    bullets: [
      "System design: services, data flows, boundaries",
      "Architecture reviews and refactor planning",
      "Scalability + reliability tradeoffs made explicit",
      "Documentation and decision records (ADR-style)",
    ],
    id: "architecture",
  },
  {
    title: "Cloud infrastructure & DevOps",
    desc:
      "Reliable deployments and operable systems: CI/CD, observability, secure infrastructure, and production readiness.",
    bullets: [
      "CI/CD pipelines and deployment automation",
      "Infrastructure foundations (cloud hosting, networking)",
      "Monitoring, logging, and alerting setup",
      "Security-first practices (least privilege, secrets)",
    ],
    id: "cloud",
  },
  // {
  //   title: "AI Integration",
  //   desc:
  //     "Intelligent systems, and AI-powered features built with scalability, security, and reliability at the core.",
  //   bullets: [
  //     "AI/ML model integration into existing systems",
  //     "API-driven AI services and automation pipelines",
  //     "Scalable inference and data processing architectures",
  //     "Ethical AI, monitoring, and lifecycle governance",
  //   ],
  //   tag: "AI",
  // },
  {
    title: "Operational systems",
    desc:
      "Systems that run smoothly in production: reliability practices, incident readiness, and continuous improvement loops.",
    bullets: [
      "Production readiness and risk assessments",
      "Runbooks, playbooks, and operational docs",
      "Post-launch iteration plan based on metrics",
      "Stability improvements without slowing delivery",
    ],
    id: "operations",
  },
  {
    title: "Technical consulting",
    desc:
      "High-signal guidance to help teams move faster with fewer mistakes, architecture, code quality, and delivery strategy.",
    bullets: [
      "Engineering roadmap and implementation planning",
      "Codebase review + improvement plan",
      "Security and compliance alignment support",
      "Team process improvements (pragmatic, not heavy)",
    ],
    id: "consulting",
  },
];

const engagementModels = [
  {
    title: "System review",
    desc:
      "A focused assessment of architecture, code quality, deployment, and reliability, plus a clear improvement plan.",
    bullets: ["1–2 weeks", "Findings + recommendations", "Priority roadmap"],
  },
  {
    title: "Build partnership",
    desc:
      "We design and implement a system with you: milestones, quality checks, and production readiness from day one.",
    bullets: ["Milestone-based delivery", "Weekly updates", "Production-grade handoff"],
  },
  {
    title: "Retainer",
    desc:
      "Ongoing engineering support: reliability improvements, new features, operational maturity, and faster iteration.",
    bullets: ["Monthly capacity", "Engineering + advisory", "Continuous improvement"],
  },
];

export default function Capabilities() {
  return (
    <Layout>
      {/* Opening: the page index is the hero */}
      <section className="on-dark bg-ink pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="flex flex-col">
            <Eyebrow tone="dark">Capabilities</Eyebrow>
            <h1 className="display text-5xl md:text-6xl xl:text-7xl">
              What we can build and run for you
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-white/75">
              We combine engineering execution with operational thinking, so the
              system works in production, not just in development.
            </p>
            <Link href="/contact" className="mt-9 self-start rounded-md">
              <Button variant="accent">Discuss a system</Button>
            </Link>
          </div>
          <nav aria-label="Capabilities on this page">
            <ul className="border-t border-white/20">
              {capabilityAreas.map((c) => (
                <li key={c.id} className="border-b border-white/20">
                  <a
                    href={`#${c.id}`}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-lime"
                  >
                    <span className="display text-3xl md:text-4xl">{c.title}</span>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 flex-none text-lime transition-transform group-hover:translate-y-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 4v16M5 13l7 7 7-7" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Capability areas: edge-to-edge rows, sides alternating */}
      {capabilityAreas.map((c, i) => (
        <section
          key={c.id}
          id={c.id}
          className="grid scroll-mt-0 bg-white even:bg-paper lg:min-h-[38rem] lg:grid-cols-2"
        >
          <Photo
            name={c.id}
            sizes="(min-width: 1024px) 65vw, 130vw"
            className={cn("aspect-[3/2] lg:aspect-auto", i % 2 === 1 && "lg:order-2")}
          />
          <div className="flex flex-col justify-center px-6 py-14 md:px-14 lg:py-24 xl:px-20">
            <Eyebrow>{`0${i + 1} / 0${capabilityAreas.length}`}</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">{c.title}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">{c.desc}</p>
            <BulletList items={c.bullets} />
          </div>
        </section>
      ))}

      {/* Engagement models */}
      <Section tone="dark">
        <Eyebrow tone="dark">Engagement models</Eyebrow>
        <h2 className="display text-4xl md:text-5xl">
          Pick the model that fits your stage
        </h2>
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/20">
          {engagementModels.map((e) => (
            <div key={e.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <h3 className="display text-2xl md:text-3xl">{e.title}</h3>
              <p className="mt-4 leading-relaxed text-white/75">{e.desc}</p>
              <BulletList items={e.bullets} tone="dark" />
            </div>
          ))}
        </div>
      </Section>

      {/* What you can expect (muted surface) */}
      <Section>
        <div>
          <Eyebrow>Our promise</Eyebrow>
          <h2 className="display text-4xl md:text-5xl">What you can expect</h2>
          <p className="mt-5 text-lg leading-relaxed text-body">
            We keep things calm, measurable, and maintainable.
          </p>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            <Mini title="Clear scope & milestones" desc="We define what done means and ship in measurable increments." />
            <Mini title="Documentation that helps" desc="Notes, decisions, and runbooks that reduce future confusion." />
            <Mini title="Production readiness" desc="Performance, reliability, and security are treated as core requirements." />
            <Mini title="Pragmatic communication" desc="Weekly updates, visible progress, and no unnecessary complexity." />
          </div>
        </div>
      </Section>

      {/* CTA */}
      <CallToAction
        title="Want us to review or build your system?"
        desc="Share the goal and constraints. We’ll propose a simple, scalable approach and a clear delivery plan."
      >
        <Link href="/contact" className="rounded-md">
          <Button>Contact Akrynix Labs</Button>
        </Link>
        <Link href="/about" className="rounded-md">
          <Button variant="secondary">Learn more</Button>
        </Link>
      </CallToAction>
    </Layout>
  );
}
