import { cn } from "@/lib/cn";

export default function BulletList({
  items,
  tone = "light",
  className,
}: {
  items: string[];
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <ul className={cn("mt-6 space-y-2.5", className, tone === "dark" ? "text-white/80" : "text-body")}>
      {items.map((b) => (
        <li key={b} className="flex gap-3">
          <span className={cn("mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full", tone === "dark" ? "bg-lime" : "bg-moss")} />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}
