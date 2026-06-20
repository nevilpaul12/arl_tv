import { Play } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { MediaFrame } from "@/components/landing/MediaFrame";
import { Reveal } from "@/components/landing/Reveal";

/** Section 7 — The Visionary's Choice (pull quote + masterclass video). */
export function Quote() {
  return (
    <SectionShell id="quote" innerClassName="p-6 sm:p-10 lg:p-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <Reveal>
            <span className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              The Visionary&apos;s Choice
            </span>
          </Reveal>

          <Reveal delay={80}>
            <blockquote className="mt-6 text-3xl font-bold italic leading-tight tracking-tight text-foreground text-balance sm:text-4xl">
              &ldquo;Precision isn&apos;t just a specification; it&apos;s an art
              form. ARL is the only screen that captures the true intent of my
              craft.&rdquo;
            </blockquote>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-primary" />
              <div>
                <div className="font-bold text-foreground">Steven Spielberg</div>
                <div className="eyebrow mt-0.5">Visionary Filmmaker</div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="relative">
            <MediaFrame label="masterclass.jpg" className="grayscale">
              <span className="grid h-16 w-16 place-items-center rounded-full border border-white/30 bg-black/40 text-foreground backdrop-blur-sm transition-transform duration-300 hover:scale-105">
                <Play className="h-6 w-6 translate-x-0.5" />
              </span>
            </MediaFrame>
            <span className="absolute bottom-3 left-3 flex items-center gap-2 text-[0.65rem] font-semibold tracking-widest text-white/80">
              <span className="h-2 w-2 rounded-full bg-primary" />
              DIRECTORIAL MASTERCLASS
            </span>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
