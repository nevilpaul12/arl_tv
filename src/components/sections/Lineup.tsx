import { Heading, Text, Button } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { MediaFrame } from "@/components/landing/MediaFrame";
import { Reveal } from "@/components/landing/Reveal";

const MODELS = [
  { name: "ARL Series O65", spec: "Pure OLED · 65-Inch", price: "$2,899", media: "model-sunset.jpg" },
  { name: "ARL Series O65", spec: "Pure OLED · 65-Inch", price: "$2,899", media: "model-drive.jpg" },
  { name: "ARL Series O65", spec: "Pure OLED · 65-Inch", price: "$2,899", media: "model-nature.jpg" },
];

/** Section 8 — The Lineup (product cards + showroom CTA). */
export function Lineup() {
  return (
    <SectionShell id="lineup" innerClassName="p-6 sm:p-10 lg:p-14">
      <Reveal>
        <span className="eyebrow">The Lineup</span>
      </Reveal>
      <Reveal delay={80}>
        <Heading as="h2" size="h2" className="mt-3 max-w-md font-bold">
          Precision Engineered Performance
        </Heading>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {MODELS.map((model, i) => (
          <Reveal
            key={model.media}
            delay={i * 100}
            className="surface-card group overflow-hidden transition-colors duration-300 hover:border-primary/40"
          >
            <MediaFrame label={model.media} className="rounded-none border-0" />
            <div className="p-6">
              <Heading as="h3" size="h5" className="font-bold">
                {model.name}
              </Heading>
              <div className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {model.spec}
              </div>
              <div className="mt-2 text-2xl font-black text-primary">
                {model.price}
              </div>
              <Text size="sm" tone="muted" className="mt-3">
                Experience infinite contrast with our self-lit OLED pixels and
                Ultra-Thin design.
              </Text>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Showroom CTA band */}
      <Reveal delay={120} className="mt-6">
        <div className="surface-card flex flex-col items-center gap-4 px-6 py-10 text-center">
          <Heading as="h3" size="h4" className="font-bold">
            The Future of Sight.
          </Heading>
          <Text tone="muted">
            Experience the full collection in our virtual showroom.
          </Text>
          <Button className="mt-2 font-semibold uppercase tracking-wide">
            Explore All Models
          </Button>
        </div>
      </Reveal>
    </SectionShell>
  );
}
