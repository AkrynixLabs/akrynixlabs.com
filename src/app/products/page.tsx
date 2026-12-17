import type { Metadata } from "next";
import Link from "next/link";

import Layout from "@/components/layout";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Akrynix Labs is building its own products from the problems we solve most often in client work.",
};

const principles = [
  {
    title: "Born from real work",
    desc: "Each product starts as a problem we have solved more than once for clients.",
  },
  {
    title: "Reliable by default",
    desc: "Secure by design and well documented, held to the same standards as the client systems we build.",
  },
  {
    title: "AI with care",
    desc: "Where a product uses AI, your data stays private, outputs are checked, and you stay in control.",
  },
  {
    title: "Simple to adopt",
    desc: "Clear setup and sensible defaults, so a team can start without a long onboarding.",
  },
];

export default function Products() {
  return (
    <Layout>
      <section className="on-dark hero-surface pb-20 pt-40 text-white md:pb-28 md:pt-48">
        <Container>
          <Eyebrow tone="dark">Products</Eyebrow>
          <h1 className="display max-w-4xl text-5xl md:text-6xl xl:text-7xl">
            Tools we’re building for growing teams
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">
            Alongside client work, we’re developing products of our own. They
            aren’t public yet. Email us and we’ll let you know when the
            first one is ready.
          </p>
          <a
            href="mailto:contact@akrynixlabs.com?subject=Product%20updates"
            className="mt-9 inline-block rounded-md"
          >
            <Button variant="accent">Get product updates</Button>
          </a>
        </Container>
      </section>

      <Section>
        <Eyebrow>How we build them</Eyebrow>
        <h2 className="display max-w-3xl text-4xl md:text-5xl">What every Akrynix product has in common</h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <li key={p.title} className="bg-white p-8">
              <span className="text-sm font-semibold text-moss">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{p.desc}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-2xl text-lg leading-relaxed text-body">
          Need something built now?{" "}
          <Link href="/capabilities" className="font-semibold text-ink underline decoration-moss decoration-2 underline-offset-4 hover:text-moss">
            See what we build for clients
          </Link>
          .
        </p>
      </Section>
    </Layout>
  );
}
