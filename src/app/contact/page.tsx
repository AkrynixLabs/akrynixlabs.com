import type { Metadata } from "next";

import ContactForm from "@/components/ContactForm";
import Layout from "@/components/layout";
import Photo from "@/components/Photo";
import Eyebrow from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Akrynix Labs for systems engineering work, consulting, or long-term technical collaboration.",
};

const include = [
  "What you’re building, or what exists today",
  "Your main goal and how you’ll measure it",
  "Budget, timeline, tech stack, and compliance limits",
  "Expected users or scale",
];

export default function Contact() {
  return (
    <Layout>
      {/* The form is the page: no hero to scroll past */}
      <div className="grid lg:min-h-svh lg:grid-cols-[1fr_1.1fr]">
        <section className="on-dark relative isolate flex min-h-[85svh] flex-col justify-between gap-16 bg-ink px-6 pb-12 pt-32 text-white md:px-12 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-12 lg:pb-16 lg:pt-40">
          <Photo
            name="glowingLaptop"
            priority
            sizes="150vh"
            className="absolute! inset-0 -z-20"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/75 via-ink/10 to-ink/95" />
          <div>
            <Eyebrow tone="dark">Contact</Eyebrow>
            <h1 className="display rise text-5xl md:text-6xl xl:text-7xl">
              Tell us what you’re building.
            </h1>
          </div>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-white/90">
              We typically respond within 24–48 hours. If you’d like a call, say
              so in your message and we’ll set one up.
            </p>
            <a
              href="mailto:contact@akrynixlabs.com?subject=Akrynix%20Labs%20Inquiry"
              className="mt-5 inline-block text-2xl font-semibold tracking-tight underline decoration-lime underline-offset-8 transition-colors hover:text-lime sm:text-3xl"
            >
              contact@akrynixlabs.com
            </a>
          </div>
        </section>

        <section className="flex flex-col justify-center bg-white px-6 py-16 md:px-12 lg:px-16 lg:pb-16 lg:pt-32 xl:px-24">
          <div className="w-full max-w-xl">
            <Eyebrow>Write to us</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">Send a message</h2>
            <div className="mt-9">
              <ContactForm />
            </div>

            <h3 className="mt-12 border-t border-line pt-8 text-lg font-medium">Helpful to include</h3>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-relaxed text-body marker:text-moss">
              {include.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
}
