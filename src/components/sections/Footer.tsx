import { Shield, Headset, Truck } from "@/components/ui";

const GUARANTEES = [
  {
    icon: Shield,
    title: "2-Year Elite Warranty",
    body: "Comprehensive coverage standard.",
  },
  {
    icon: Headset,
    title: "ARL Support",
    body: "Every issue solved within 24 hours.",
  },
  {
    icon: Truck,
    title: "Full Cash on Delivery",
    body: "Available all over the city.",
  },
];

/** Section 11 — Footer (guarantee strip + brand bar). */
export function Footer() {
  return (
    <footer className="w-full px-3">
      <div className="mx-auto max-w-[1360px]">
        {/* Guarantee strip */}
        <div className="grid gap-6 border-t border-border py-8 sm:grid-cols-3">
          {GUARANTEES.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex items-center justify-center gap-3 text-center sm:text-left">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-primary">
                <Icon className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-foreground">
                  {title}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {body}
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* Brand bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 sm:flex-row">
          <a
            href="#hero"
            className="flex items-center gap-2 text-lg font-black tracking-tight text-foreground"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-black text-primary-foreground">
              A
            </span>
            ARL
          </a>
          <p className="text-xs tracking-wide text-muted-foreground">
            © 2026 ARL TV. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
