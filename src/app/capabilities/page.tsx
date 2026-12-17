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
import BulletList from "@/components/ui/BulletList";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Explore Akrynix Labs’ engineering capabilities across secure web platforms, cloud infrastructure, DevOps, systems architecture, and responsible AI.",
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
      "Product-grade web systems: sites, dashboards, portals, internal tools, and APIs, secure from the first commit, with AI features where they genuinely help users.",
    bullets: [
      "Next.js / React architecture and component systems",
      "Performance, accessibility, and SEO best practices",
      "AI-assisted features: search, summaries, and assistants with human oversight",
      "Secure auth, input validation, and OWASP-aware code",
    ],
    id: "web",
  },
  {
    title: "Systems architecture",
    desc:
      "Clear boundaries, pragmatic patterns, and secure, scalable foundations, including where AI models and sensitive data fit, and where they should not.",
    bullets: [
      "System design: services, data flows, boundaries",
      "Architecture reviews and refactor planning",
      "Threat modelling and security architecture",
      "Data flows for AI models: privacy, access, and evaluation",
    ],
    id: "architecture",
  },
  {
    title: "Cloud infrastructure & DevOps",
    desc:
      "Reliable, security-heavy infrastructure: CI/CD with security checks, hardened cloud environments, and observability for apps and AI workloads.",
    bullets: [
      "CI/CD pipelines and deployment automation",
      "Infrastructure foundations (cloud hosting, networking)",
      "Monitoring, logging, and alerting setup",
      "Least privilege, secrets management, and dependency scanning",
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
      "Systems that run smoothly and safely in production: reliability practices, security monitoring, incident readiness, and watching AI features for drift.",
    bullets: [
      "Production readiness and risk assessments",
      "Runbooks, playbooks, and operational docs",
      "Security monitoring, alerting, and incident response",
      "Monitoring AI outputs for quality, drift, and misuse",
      "Stability improvements without slowing delivery",
    ],
    id: "operations",
  },
  {
    title: "Technical consulting",
    desc:
      "Clear guidance to help teams move faster with fewer mistakes: architecture, code quality, security posture, and when AI is the right tool.",
    bullets: [
      "Engineering roadmap and implementation planning",
      "Codebase review + improvement plan",
      "Security audits and compliance alignment",
      "Responsible AI readiness: use cases, risks, and guardrails",
      "Team process improvements (pragmatic, not heavy)",
    ],
    id: "consulting",
  },
];

const engagementModels = [
  {
    title: "System review",
    desc:
      "A focused assessment of architecture, code quality, security, deployment, and reliability, plus a clear improvement plan.",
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

const steps = [
  {
    title: "Discovery",
    desc: "Clarify goals, constraints, security risk, and success metrics. Decide honestly whether AI helps. Prefer the simplest system that matches the real need.",
  },
  {
    title: "Architecture",
    desc: "Define boundaries, data flow, threat model, and key decisions early, so execution stays clean, consistent, and secure.",
  },
  {
    title: "Build",
    desc: "Implement in increments with code review, security testing, and checks for performance and maintainability. AI features are evaluated before they ship.",
  },
  {
    title: "Operate",
    desc: "Plan for production: monitoring, logging, security alerts, incident readiness, and keeping an eye on AI behaviour after launch.",
  },
];

const practices = [
  { title: "Milestone-based delivery", desc: "Progress is visible, measurable, and easy to track." },
  { title: "Documentation that helps", desc: "Decisions, runbooks, and notes that reduce future confusion." },
  { title: "Security-first defaults", desc: "Least privilege, encrypted data, safe deployments, and regular security reviews." },
  { title: "Responsible AI use", desc: "AI only where it adds value, with human oversight, transparency, and data kept private." },
  { title: "Performance awareness", desc: "Speed, accessibility, and UX are treated as engineering outcomes." },
  { title: "Privacy by design", desc: "Collect only the data you need, protect it well, and be clear about how it is used." },
];

const pageIndex = [
  ...capabilityAreas.map((c) => ({ id: c.id as string, title: c.title })),
  { id: "approach", title: "Our approach" },
];

export default function Capabilities() {
  return (
    <Layout>
      {/* Opening: the page index is the hero */}
      <section className="on-dark relative isolate bg-ink pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <Photo
          name="soldering"
          priority
          sizes="100vw"
          position="object-[70%_50%]"
          className="absolute! inset-0 -z-20"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/95 via-ink/80 to-ink/60" />
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="flex flex-col">
            <Eyebrow tone="dark">Capabilities</Eyebrow>
            <h1 className="display text-5xl md:text-6xl xl:text-7xl">
              What we can build and run for you
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-white/75">
              We combine engineering execution with operational thinking, strong
              security, and a careful use of AI, so the system works safely in
              production, not just in development.
            </p>
            <Link href="/contact" className="mt-9 self-start rounded-md">
              <Button variant="accent">Discuss a system</Button>
            </Link>
          </div>
          <nav aria-label="Capabilities on this page">
            <ul className="border-t border-white/20">
              {pageIndex.map((c) => (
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

      {/* Approach: how a project runs */}
      <Section id="approach">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Our approach</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">Think first, then build.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-body">
              We lead with architecture, build security in from the start, use AI
              responsibly, and design systems that evolve without constant rewrites.
            </p>
            <Photo
              name="whiteboard"
              sizes="(min-width: 1024px) 32rem, 100vw"
              position="object-[22%_50%]"
              className="mt-10 aspect-[4/3] rounded-lg"
            />
          </div>

          <div>
            <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">How a project runs</h3>
            <ol className="mt-10">
              {steps.map((s, i) => (
                <li key={s.title} className="group relative flex gap-6 pb-12 last:pb-0 md:gap-8">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-6 top-12 w-px bg-ink/20 group-last:hidden"
                  />
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-ink text-lg font-bold text-lime">
                    {i + 1}
                  </span>
                  <div className="pt-2">
                    <h4 className="text-xl font-semibold tracking-tight">{s.title}</h4>
                    <p className="mt-2 max-w-lg leading-relaxed text-body">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="mt-20 text-2xl font-semibold tracking-tight md:text-3xl">Practices we apply throughout</h3>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {practices.map((p) => (
                <li key={p.title} className="bg-white p-6">
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{p.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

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

      {/* CTA */}
      <CallToAction
        title="Want us to review or build your system?"
        desc="Share the goal and constraints. We’ll propose a simple, scalable approach and a clear delivery plan."
      >
        <Link href="/contact" className="rounded-md">
          <Button>Contact Akrynix Labs</Button>
        </Link>
        <Link href="/#about" className="rounded-md">
          <Button variant="secondary">Learn more</Button>
        </Link>
      </CallToAction>
    </Layout>
  );
}
