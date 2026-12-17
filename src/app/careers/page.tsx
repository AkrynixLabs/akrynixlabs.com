import type { Metadata } from "next";

import Layout from "@/components/layout";
import Photo from "@/components/Photo";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work with Akrynix Labs: engineers who care about secure, reliable systems and the responsible use of AI.",
};

const traits = [
  { title: "Clear thinking", desc: "You explain trade-offs plainly and prefer the simple solution that works." },
  { title: "Care for quality", desc: "You write secure code, docs, and runbooks the next person will thank you for." },
  { title: "Ownership", desc: "You follow your work into production and keep improving it there." },
  { title: "Curiosity", desc: "You dig into how systems and AI tools behave, and question them before you trust them." },
];

const careersMail = "mailto:contact@akrynixlabs.com?subject=Careers%20at%20Akrynix%20Labs";

export default function Careers() {
  return (
    <Layout>
      {/* Opening: text beside a photo */}
      <section className="bg-paper pb-20 pt-36 md:pb-28 md:pt-44">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Careers</Eyebrow>
            <h1 className="display text-5xl md:text-6xl xl:text-7xl">
              Build systems that last, with us.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-body">
              We don’t have open roles listed right now. We still like hearing
              from engineers who care about reliable systems, so tell us about
              yourself and the work you’re proud of.
            </p>
            <a href={careersMail} className="mt-9 inline-block rounded-md">
              <Button>Send us your CV</Button>
            </a>
          </div>
          <Photo
            name="longTable"
            priority
            sizes="(min-width: 1024px) 38rem, 100vw"
            className="aspect-[4/3] rounded-lg"
          />
        </Container>
      </section>

      <Section>
        <Eyebrow>Who we look for</Eyebrow>
        <h2 className="display max-w-3xl text-4xl md:text-5xl">What matters more than a job title</h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {traits.map((t) => (
            <li key={t.title} className="bg-white p-7">
              <h3 className="text-xl font-semibold tracking-tight">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{t.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

    </Layout>
  );
}
