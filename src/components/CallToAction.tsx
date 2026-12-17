import Container from "./ui/Container";

export default function CallToAction({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-paper py-20 md:py-24">
      <Container>
        <div className="grid items-end gap-10 rounded-lg bg-lime p-8 sm:p-12 md:grid-cols-[1.4fr_1fr] md:p-16">
          <div>
            <h2 className="display text-4xl md:text-5xl">{title}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">{desc}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">{children}</div>
        </div>
      </Container>
    </section>
  );
}
