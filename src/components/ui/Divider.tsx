import { cn } from "@/lib/cn";

export default function Divider({ className }: { className?: string }) {
  return <div className={cn("border-t border-line", className)} />;
}
