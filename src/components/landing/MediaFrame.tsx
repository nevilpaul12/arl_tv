import { cn } from "@/lib/utils";

type MediaFrameProps = {
  /** Filename hint shown faintly + documents what real asset to drop in. */
  label?: string;
  /** Tailwind aspect ratio utility, e.g. "aspect-video". */
  className?: string;
  children?: React.ReactNode;
};

/**
 * Placeholder for a photographic/screen asset. Renders a cinematic dark panel
 * with a soft orange screen-glow so layouts read correctly before real imagery
 * exists. Swap by replacing instances with <Image src="/landing/<label>" .../>.
 */
export function MediaFrame({ label, className, children }: MediaFrameProps) {
  return (
    <div
      data-media={label}
      className={cn(
        "relative grid place-items-center overflow-hidden rounded-xl border border-white/5",
        "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(249,115,22,0.18),transparent_55%),linear-gradient(160deg,#1b1b1b,#0c0c0c)]",
        "aspect-video",
        className
      )}
    >
      {/* Screen sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,0.04)_50%,transparent_60%)]"
      />
      {children ?? (
        <span className="select-none text-sm font-black tracking-[0.35em] text-white/15">
          ARL
        </span>
      )}
      {label && (
        <span className="absolute bottom-2 right-2.5 select-none text-[0.6rem] font-medium tracking-wide text-white/20">
          {label}
        </span>
      )}
    </div>
  );
}
