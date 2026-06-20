import { cn } from "@/lib/utils";

/**
 * Hand-rolled inline icon set (no icon dependency, per the lean-bundle brief).
 * Lucide-style geometry: 24×24 grid, 1.75 stroke, rounded caps. Color follows
 * `currentColor`; size via the `className` (defaults to 1.25rem square).
 */
type IconProps = React.SVGProps<SVGSVGElement>;

function Svg({ className, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const ArrowUpRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Svg>
);

export const Check = (p: IconProps) => (
  <Svg {...p}>
    <path d="m20 6-11 11-5-5" />
  </Svg>
);

export const CheckCircle = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </Svg>
);

export const Star = ({ className, ...p }: IconProps) => (
  <Svg className={cn("h-4 w-4", className)} {...p}>
    <path d="M12 3.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L12 17.77l-5.2 2.73.99-5.78-4.21-4.1 5.82-.85L12 3.5Z" />
  </Svg>
);

export const Waveform = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" />
  </Svg>
);

export const SoundWaves = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 9v6M10 6v12" />
    <path d="M14 8a5 5 0 0 1 0 8M17.5 5a9 9 0 0 1 0 14" />
  </Svg>
);

export const Cpu = (p: IconProps) => (
  <Svg {...p}>
    <rect x="7" y="7" width="10" height="10" rx="2" />
    <path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3" />
  </Svg>
);

export const Gamepad = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 11h2M8 10v2M15 11h.01M17.5 13h.01" />
    <rect x="3" y="7" width="18" height="11" rx="4" />
  </Svg>
);

export const Cursor = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 3l6.5 16 2.2-6.3L20 10.5 5 3Z" />
  </Svg>
);

export const ChevronDown = (p: IconProps) => (
  <Svg {...p}>
    <path d="m6 9 6 6 6-6" />
  </Svg>
);

export const Play = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </Svg>
);

export const Shield = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
);

export const Headset = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
    <path d="M4 13a2 2 0 0 1 2 2v2a2 2 0 0 1-4 0v-2a2 2 0 0 1 2-2ZM20 13a2 2 0 0 1 2 2v2a2 2 0 0 1-4 0v-2a2 2 0 0 1 2-2Z" />
    <path d="M20 17v1a3 3 0 0 1-3 3h-3" />
  </Svg>
);

export const Truck = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" />
    <circle cx="7" cy="18" r="1.6" />
    <circle cx="17" cy="18" r="1.6" />
  </Svg>
);

export const Sparkle = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M17.7 6.3l-2.5 2.5M8.8 15.2l-2.5 2.5" />
  </Svg>
);

export const Quote = ({ className, ...p }: IconProps) => (
  <Svg className={cn("h-8 w-8", className)} fill="currentColor" stroke="none" {...p}>
    <path d="M9 6c-3 0-5 2.2-5 5.5C4 15 6 17 8.5 17c.4 0 .8 0 1.2-.2-.6 1.4-1.9 2.4-3.4 2.7-.3.1-.5.4-.4.7.1.3.4.5.7.4C9.9 20.7 12 17.7 12 13.5V11C12 8 11 6 9 6ZM19 6c-3 0-5 2.2-5 5.5 0 3.3 2 5.5 4.5 5.5.4 0 .8 0 1.2-.2-.6 1.4-1.9 2.4-3.4 2.7-.3.1-.5.4-.4.7.1.3.4.5.7.4C19.9 20.7 22 17.7 22 13.5V11C22 8 21 6 19 6Z" />
  </Svg>
);
