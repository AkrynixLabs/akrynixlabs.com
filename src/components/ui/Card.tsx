import { cn } from "@/lib/cn";

export default function Card({
  id,
  title,
  desc,
  children,
  tone = "light",
  className,
}: {
  id?: string;
  title?: string;
  desc?: string;
  children?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      id={id}
      className={cn(
        "rounded-lg border p-7 md:p-8",
        tone === "dark" ? "border-white/15 bg-white/5" : "border-line bg-white",
        className
      )}
    >
      {title && <h3 className="display text-2xl md:text-3xl">{title}</h3>}
      {desc && (
        <p className={cn("mt-4 leading-relaxed", tone === "dark" ? "text-white/75" : "text-body")}>
          {desc}
        </p>
      )}
      {children}
    </div>
  );
}
