import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  /** Wrap the panel in the signature glowing orange frame. */
  glow?: boolean;
  /** Extra classes on the inner panel (padding, layout, etc.). */
  innerClassName?: string;
  className?: string;
  "aria-label"?: string;
  children: React.ReactNode;
};

/**
 * The repeating landing-page chrome for every section after the hero:
 * a 12px gutter from the page body (the brief's requirement) and a centered,
 * max-width panel — optionally wrapped in the glowing orange frame.
 *
 * Vertical 12px spacing between sections comes from the `gap-3` on the page's
 * section stack, so margins are a consistent 12px on all four sides.
 */
export function SectionShell({
  id,
  glow = true,
  innerClassName,
  className,
  children,
  ...props
}: SectionShellProps) {
  return (
    <section id={id} className={cn("w-full px-3", className)} {...props}>
      <div
        className={cn(
          "mx-auto w-full max-w-[1360px] overflow-hidden",
          glow ? "glow-frame" : "rounded-[var(--radius-2xl)] bg-card",
          innerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
