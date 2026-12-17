import LogoMark from "@/components/LogoMark";

export default function Loading() {
  return (
    <div role="status" className="hero-surface flex min-h-screen items-center justify-center text-white">
      <LogoMark className="h-20 w-20 motion-safe:animate-pulse" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
