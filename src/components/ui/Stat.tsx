import { cn } from "@/lib/cn";

export default function Stat({
  label,
  value,
  tone = "light",
}: {
  label: string;
  value: string;
  tone?: "light" | "dark";
}) {
  return (
    <div>
      <p className={cn("text-xl font-bold tracking-tight", tone === "dark" ? "text-white" : "text-ink")}>
        {value}
      </p>
      <p className={cn("mt-1 text-sm", tone === "dark" ? "text-white/75" : "text-body")}>{label}</p>
    </div>
  );
}
