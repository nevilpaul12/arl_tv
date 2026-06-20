import { Heading, Text, Waveform, SoundWaves, Cpu, Gamepad } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { Reveal } from "@/components/landing/Reveal";

const FEATURES = [
  {
    icon: Waveform,
    title: "Acoustic Surface",
    body: "The entire screen acts as a speaker, precisely matching sound with the action on screen.",
  },
  {
    icon: SoundWaves,
    title: "Spatial Sound",
    body: "Advanced algorithms create a three-dimensional audio sphere around you without external speakers.",
  },
  {
    icon: Cpu,
    title: "AI Navigation",
    body: "Cognitive processor analyzes depth, textures, and color to instantly upscale any content.",
  },
  {
    icon: Gamepad,
    title: "Pro Gaming",
    body: "144Hz refresh rate, VRR, and HDMI 2.1 support for tearing-free, ultra-responsive gameplay.",
  },
];

/** Section 3 — Sensory Perfection (four-up feature grid). */
export function Features() {
  return (
    <SectionShell id="features" innerClassName="p-6 sm:p-10 lg:p-14">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <Heading as="h2" size="h2" className="font-bold">
            Sensory Perfection
          </Heading>
        </Reveal>
        <Reveal delay={100}>
          <Text tone="muted" className="mt-3">
            Immersive audio and intelligent processing that adapts to your
            environment.
          </Text>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, body }, i) => (
          <Reveal
            key={title}
            delay={i * 90}
            className="surface-card group p-6 transition-colors duration-300 hover:border-primary/40"
          >
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent text-primary transition-transform duration-300 group-hover:scale-105">
              <Icon />
            </span>
            <Heading as="h3" size="h5" className="mt-5 font-bold">
              {title}
            </Heading>
            <Text size="sm" tone="muted" className="mt-2">
              {body}
            </Text>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
