"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { cn } from "@/lib/cn";
import { photos, type PhotoName } from "@/lib/photos";

// Ask Unsplash for the right size directly, so nothing is stored or re-encoded here.
function unsplash({ src, width, quality }: ImageLoaderProps) {
  return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 82}`;
}

/** Fills its box and crops to fit. Set the shape and size with className. */
export default function Photo({
  name,
  sizes,
  className,
  position = "object-center",
  priority,
}: {
  name: PhotoName;
  sizes: string;
  className?: string;
  /** object-position class, to keep the subject in view when cropped */
  position?: string;
  priority?: boolean;
}) {
  const { id, alt } = photos[name];
  return (
    <div className={cn("relative overflow-hidden bg-ink-soft", className)}>
      <Image loader={unsplash} src={id} alt={alt} fill sizes={sizes} preload={priority} className={cn("object-cover", position)} />
    </div>
  );
}
