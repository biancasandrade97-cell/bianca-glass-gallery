import { cn } from "@/lib/utils";

/** Washi-tape strip used to "stick" photos. Position it with className. */
export function Tape({ className, rotate = -6 }: { className?: string; rotate?: number }) {
  return (
    <span
      aria-hidden
      className={cn("tape pointer-events-none absolute z-10 h-7 w-24", className)}
      style={{ rotate: `${rotate}deg` }}
    />
  );
}
