import { cn } from "@/lib/cn";

/** The small green label that sits above a section heading. */
export default function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mb-4 flex items-center gap-2.5 text-sm font-semibold",
        tone === "dark" ? "text-lime" : "text-moss",
        className
      )}
    >
      <span aria-hidden="true" className="h-0.5 w-6 bg-current" />
      {children}
    </p>
  );
}
