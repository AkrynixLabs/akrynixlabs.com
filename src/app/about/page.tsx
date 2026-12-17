import type { Metadata } from "next";
import Link from "next/link";

import Layout from "@/components/layout";
import Photo from "@/components/Photo";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Mini from "@/components/ui/Mini";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Akrynix Labs is a technology and systems engineering lab focused on building reliable, scalable, long-lived digital systems.",
};

const principles = [
  {
    title: "Systems thinking",
    desc: "We design software as an evolving system: boundaries, behavior, and operations over time.",
  },
  {
    title: "Clarity over cleverness",
    desc: "Maintainability is a feature. Readable systems scale better than complexity.",
  },
  {
    title: "Reliability is engineered",
    desc: "Performance, observability, and operational readiness are part of the build, not an afterthought.",
  },
  {
    title: "Build for change",
    desc: "We expect iteration and choose structures that grow without constant rewrites.",
  },
];

export default function About() {
  return (
    <Layout>
      {/* Opening: type first, then one wide photo that runs into the dark band */}
      <section className="bg-paper pt-40 md:pt-48">
        <Container>
          <Eyebrow className="justify-center">About Akrynix Labs</Eyebrow>
          <h1 className="display rise mx-auto max-w-5xl text-center text-5xl md:text-6xl xl:text-7xl">
            We build systems that outlive the launch.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-center text-lg leading-relaxed text-body md:text-xl md:leading-relaxed">
            Akrynix Labs operates as a systems partner, designing, building, and
            improving digital systems across web and cloud.
          </p>
        </Container>
        <div className="mt-14 bg-linear-to-b from-paper from-50% to-ink to-50% md:mt-20">
          <Container>
            <Photo
              name="teamTable"
              priority
              sizes="(min-width: 1280px) 77rem, 130vw"
              position="object-[50%_45%]"
              className="aspect-[4/3] rounded-lg md:aspect-[2/1]"
            />
          </Container>
        </div>
      </section>

      {/* What we optimize for */}
      <section className="on-dark bg-ink pb-20 pt-16 text-white md:pb-28 md:pt-20">
        <Container>
          <Eyebrow tone="dark">Our priorities</Eyebrow>
          <h2 className="display max-w-3xl text-4xl md:text-5xl">
            What we optimize for
          </h2>
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            <Mini tone="dark" title="Maintainability" desc="Clean boundaries, readable code, and docs that prevent future confusion." />
            <Mini tone="dark" title="Scalability" desc="Foundations that support growth in users, data, and features without rewrites." />
            <Mini tone="dark" title="Reliability" desc="Monitoring, performance, and incident readiness as first-class requirements." />
            <Mini tone="dark" title="Delivery velocity" desc="Pragmatic decisions that keep teams shipping without accumulating chaos." />
          </div>
        </Container>
      </section>

      {/* Principles: heading stays in view beside the list */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Principles</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">
              The principles we work by
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-body">
              Simple, durable engineering practices that reduce risk and
              increase long-term velocity.
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {principles.map((p) => (
              <div key={p.title} className="py-9 md:py-11">
                <dt className="display text-3xl md:text-4xl">{p.title}</dt>
                <dd className="mt-4 max-w-xl text-lg leading-relaxed text-body">{p.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Closing */}
      <Section tone="muted">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">Work with us</Eyebrow>
          <h2 className="display text-4xl md:text-5xl">Let’s work as systems partners</h2>
          <p className="mt-6 text-lg leading-relaxed text-body">
            Whether you’re building new or stabilizing an existing system, we can
            help you plan, execute, and ship with production-grade discipline.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="rounded-md">
              <Button>Start a conversation</Button>
            </Link>
            <Link href="/capabilities" className="rounded-md">
              <Button variant="secondary">Explore capabilities</Button>
            </Link>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
