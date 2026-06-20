import { Heading, Text, CheckCircle } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { MediaFrame } from "@/components/landing/MediaFrame";
import { Reveal } from "@/components/landing/Reveal";

const PILLARS = [
  "Heritage of Excellence",
  "Visionary Engineering",
  "Uncompromising Craftsmanship",
];

/** Section 2 — Our Story (split media / narrative inside the glow frame). */
export function Story() {
  return (
    <SectionShell id="story" innerClassName="p-6 sm:p-10 lg:p-14">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <MediaFrame label="story.jpg" className="shadow-2xl" />
        </Reveal>

        <div>
          <Reveal>
            <Heading as="h2" size="h2" className="font-bold">
              Our Story:
              <br />
              <em className="italic text-primary">Cinematic Perfection</em>
            </Heading>
          </Reveal>

          <Reveal delay={100}>
            <Text tone="muted" className="mt-5 max-w-prose">
              Founded at the intersection of cinematic art and silicon
              engineering, ARL was born from a simple obsession: to recreate the
              theater experience within the sanctuary of the home. We don&apos;t
              just build screens; we craft windows into other worlds.
            </Text>
          </Reveal>

          <ul className="mt-8 space-y-3.5">
            {PILLARS.map((item, i) => (
              <Reveal as="li" key={item} delay={160 + i * 80}>
                <span className="flex items-center gap-3 text-sm font-medium tracking-[0.12em] text-foreground/90 uppercase">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                  {item}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}
