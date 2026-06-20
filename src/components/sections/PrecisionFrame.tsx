import { Heading, Text } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { MediaFrame } from "@/components/landing/MediaFrame";
import { Reveal } from "@/components/landing/Reveal";

/** Section 4 — Precision in Every Frame (hero TV showcase). */
export function PrecisionFrame() {
  return (
    <SectionShell id="showcase" innerClassName="p-6 sm:p-10 lg:p-14">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <Heading as="h2" size="h2" className="font-bold">
            Precision in Every Frame
          </Heading>
        </Reveal>
        <Reveal delay={100}>
          <Text tone="muted" className="mt-3">
            Experience a UI that responds to your intent with fluid, air-mouse
            precision.
          </Text>
        </Reveal>
      </div>

      {/* TV unit: screen + bezel + stand */}
      <Reveal delay={160} className="mx-auto mt-10 max-w-4xl">
        <div className="rounded-2xl border border-white/10 bg-black/40 p-2 shadow-[0_30px_80px_-30px_rgb(var(--glow)/0.5)] sm:p-3">
          <MediaFrame label="showcase.jpg" className="rounded-lg" />
          <div className="pt-2 text-center text-xs font-black tracking-[0.3em] text-white/40">
            ARL
          </div>
        </div>
        <div className="mx-auto mt-1 h-8 w-px bg-gradient-to-b from-white/20 to-transparent" />
        <div className="mx-auto h-1 w-40 rounded-full bg-white/5" />
      </Reveal>
    </SectionShell>
  );
}
