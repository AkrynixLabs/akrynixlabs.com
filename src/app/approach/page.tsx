import type { Metadata } from "next";
import Link from "next/link";

import Layout from "@/components/layout";
import Photo from "@/components/Photo";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "Akrynix Labs leads with architecture and operational thinking, building systems that scale without unnecessary complexity.",
};

const steps = [
  {
    title: "Discovery",
    desc: "Clarify goals, constraints, risk, and success metrics. Prefer the simplest system that matches the real need.",
  },
  {
    title: "Architecture",
    desc: "Define boundaries, data flow, and key decisions early, so execution stays clean and consistent.",
  },
  {
    title: "Build",
    desc: "Implement with code quality discipline, incremental delivery, and checks for performance and maintainability.",
  },
  {
    title: "Operate",
    desc: "Plan for production: monitoring, logging, incident readiness, and post-launch iteration based on signal.",
  },
];

const practices = [
  { title: "Milestone-based delivery", desc: "Progress is visible, measurable, and easy to track." },
  { title: "Documentation that helps", desc: "Decisions, runbooks, and notes that reduce future confusion." },
  { title: "Security-first defaults", desc: "Least privilege, safe deployment practices, and responsible data handling." },
  { title: "Performance awareness", desc: "Speed, accessibility, and UX are treated as engineering outcomes." },
];

export const dynamic = "force-static";

export default function Approach() {
  return (
    <Layout>
      {/* Split screen: the photo stays put while the process scrolls past it */}
      <div className="grid lg:grid-cols-2">
        <section className="on-dark relative isolate flex min-h-[78svh] flex-col justify-end bg-ink px-6 pb-12 pt-32 text-white md:px-12 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-12 lg:sticky lg:top-0 lg:h-svh lg:pb-16">
          <Photo
            name="whiteboard"
            priority
            sizes="150vh"
            position="object-[22%_50%]"
            className="absolute! inset-0 -z-20"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 via-40% to-transparent" />
          <Eyebrow tone="dark">Our approach</Eyebrow>
          <h1 className="display rise text-5xl md:text-6xl xl:text-7xl">
            Think first, then build.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
            We lead with architecture, prioritize reliability, and design systems
            that evolve without constant rewrites.
          </p>
        </section>

        <div className="bg-white px-6 py-16 md:px-12 lg:px-16 lg:pb-28 lg:pt-36 xl:px-20">
          <Eyebrow>The process</Eyebrow>
          <h2 className="display text-4xl md:text-5xl">How a project runs</h2>
          <ol className="mt-12">
            {steps.map((s, i) => (
              <li key={s.title} className="group relative flex gap-6 pb-14 last:pb-0 md:gap-8">
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-7 top-14 w-px bg-ink/20 group-last:hidden"
                />
                <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-ink text-xl font-bold text-lime">
                  {i + 1}
                </span>
                <div className="pt-2.5">
                  <h3 className="display text-2xl md:text-3xl">{s.title}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-body">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <Eyebrow className="mt-24">Throughout</Eyebrow>
          <h2 className="display text-4xl md:text-5xl">Practices we apply throughout</h2>
          <ul className="mt-10 border-t border-line">
            {practices.map((p) => (
              <li key={p.title} className="border-b border-line py-6">
                <h3 className="text-lg font-medium">{p.title}</h3>
                <p className="mt-1.5 leading-relaxed text-body">{p.desc}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20 rounded-lg bg-paper p-8 md:p-10">
            <h2 className="display text-4xl md:text-5xl">Want a system review?</h2>
            <p className="mt-4 text-lg leading-relaxed text-body">
              We can review architecture, code quality, deployments, and
              reliability risks, then give you a clear improvement plan.
            </p>
            <Link href="/contact" className="mt-7 inline-block rounded-md">
              <Button>Request a review</Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
