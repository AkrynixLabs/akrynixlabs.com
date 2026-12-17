import { cn } from "@/lib/cn";

export default function Mini({
  title,
  desc,
  tone = "light",
}: {
  title: string;
  desc: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn("border-t pt-5", tone === "dark" ? "border-white/20" : "border-ink/20")}>
      <h3 className="display text-2xl md:text-3xl">{title}</h3>
      <p className={cn("mt-3 leading-relaxed", tone === "dark" ? "text-white/75" : "text-body")}>
        {desc}
      </p>
    </div>
  );
}
