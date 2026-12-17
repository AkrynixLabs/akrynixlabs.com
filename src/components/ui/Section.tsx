import { cn } from "@/lib/cn";
import Container from "./Container";

type Tone = "light" | "muted" | "dark";

const toneClasses: Record<Tone, string> = {
  light: "bg-white text-ink",
  muted: "bg-paper text-ink",
  dark:
    "on-dark bg-ink text-white",
};

export default function Section({
  children,
  className,
  tone = "light",
  containerClassName,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: Tone;
  containerClassName?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-20 md:py-28", toneClasses[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
