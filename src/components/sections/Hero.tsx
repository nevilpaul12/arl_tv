import { Button, Heading, Text, Cursor, ArrowRight } from "@/components/ui";
import { Reveal } from "@/components/landing/Reveal";

/**
 * Section 1 — full-bleed cinematic hero.
 *
 * The atmospheric backdrop is a layered CSS gradient (warm room glow + vignette)
 * so there's no missing-asset risk. To use the real photograph, drop it at
 * `public/landing/hero.jpg` and uncomment the <Image> block below.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] w-full items-end overflow-hidden bg-background"
    >
      {/* Atmospheric backdrop */}
      <div aria-hidden className="absolute inset-0">
        {/* <Image src="/landing/hero.jpg" alt="" fill priority className="object-cover" /> */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_78%_35%,rgba(249,115,22,0.55),transparent_55%),radial-gradient(90%_70%_at_15%_20%,rgba(124,45,18,0.45),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-[radial-gradient(140%_120%_at_50%_-10%,transparent_50%,rgba(0,0,0,0.7))]" />
      </div>

      {/* Content */}
      <div className="relative mx-auto w-full max-w-[1360px] px-6 pb-28 pt-32 sm:px-10 sm:pb-32 lg:pb-40">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">The New Standard in 4K</span>
          </Reveal>

          <Reveal delay={80}>
            <Heading
              as="h1"
              size="display"
              className="mt-5 font-black text-balance"
            >
              Experience the <em className="italic text-primary">Future</em> of
              Cinematic Brilliance
            </Heading>
          </Reveal>

          <Reveal delay={160}>
            <Text size="lead" tone="muted" className="mt-6 max-w-xl text-balance">
              Uncompromising precision meets fluid intelligence. The ARL Series-X
              redefines what it means to see.
            </Text>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="font-semibold tracking-wide">
                Buy Now
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-semibold tracking-wide"
              >
                Explore All
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Floating "Advanced Cursor" chip — hidden on the smallest screens */}
      <Reveal
        delay={360}
        className="absolute bottom-28 right-6 hidden items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md sm:right-10 sm:flex lg:bottom-40"
      >
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-foreground">
          <Cursor className="h-4 w-4" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-bold tracking-wide text-foreground">
            Advanced Cursor
          </span>
          <span className="block text-xs text-muted-foreground">
            with Gesture Control
          </span>
        </span>
      </Reveal>
    </section>
  );
}
