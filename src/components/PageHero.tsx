import Container from "./ui/Container";

export default function PageHero({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="hero-surface on-dark text-white">
      <Container className="pb-20 pt-40 md:pb-28 md:pt-52">
        <div className="rise max-w-4xl">
          <h1 className="display text-5xl md:text-6xl xl:text-7xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75">{desc}</p>
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
