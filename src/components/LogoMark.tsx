/** Akrynix hexagon mark. The frame and "A" follow the text colour; the "L" stays brand green. */
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="196 120 682 722" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M211 574V304L512 135l302 169v196h-24V317L512 161 235 317v213z" />
        <path d="M406 296h102l146 348h-70L466 366l-65 123h89l27 66H371l-46 89-71 9 266 148 250-139h47L520 827 216 659z" />
      </g>
      <path d="M540 296h76l99 244h106l41 104H684z" fill="#8fd14f" />
    </svg>
  );
}
