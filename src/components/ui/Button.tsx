import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "secondary" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-ink-soft",
  accent: "bg-lime text-ink hover:bg-lime-bright",
  secondary: "border border-ink/30 text-ink hover:border-ink hover:bg-ink/5",
  "outline-light": "border border-white/45 text-white hover:border-white hover:bg-white/10",
};

export default function Button({
  children,
  className,
  variant = "primary",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md px-6 py-3 font-semibold transition-colors",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
