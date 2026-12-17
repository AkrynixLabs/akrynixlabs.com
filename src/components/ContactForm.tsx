const input =
  "w-full rounded-md border border-ink/35 bg-white px-4 py-3 placeholder:text-body/80 focus:border-moss";

/** The enquiry form, posted to Formspree. Used on Home and Contact. */
export default function ContactForm() {
  return (
    <form action="https://formspree.io/f/xgoovwzo" method="POST" className="grid gap-5">
      <input type="hidden" name="_subject" value="New Akrynix Labs Inquiry" />

      {/* Honeypot */}
      <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name">
          <input name="name" id="name" placeholder="Your name" className={input} required />
        </Field>
        <Field label="Email" htmlFor="email">
          <input
            name="email"
            id="email"
            type="email"
            placeholder="you@example.com"
            className={input}
            required
          />
        </Field>
      </div>

      <Field label="Message" htmlFor="message">
        <textarea
          name="message"
          id="message"
          placeholder="Tell us what you’re building, your goal, timeline, constraints, and what ‘done’ looks like."
          rows={6}
          className={input}
          required
        />
      </Field>

      <div className="mt-1">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-ink px-7 py-3 font-semibold text-white transition-colors hover:bg-moss"
        >
          Send message
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
