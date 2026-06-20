"use client";

import { useState } from "react";
import { Heading, Text } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { Reveal } from "@/components/landing/Reveal";

/** Section 6 — True-to-Life Clarity (draggable before/after comparison). */
export function ClaritySlider() {
  const [pos, setPos] = useState(52);

  return (
    <SectionShell id="clarity" innerClassName="p-6 sm:p-10 lg:p-14">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <Heading as="h2" size="h2" className="font-bold">
            True-to-Life Clarity
          </Heading>
        </Reveal>
        <Reveal delay={100}>
          <Text tone="muted" className="mt-3">
            Experience the breathtaking difference of ARL 4K technology.
          </Text>
        </Reveal>
      </div>

      <Reveal delay={160} className="mx-auto mt-10 max-w-4xl">
        <div className="relative aspect-video select-none overflow-hidden rounded-xl border border-white/10">
          {/* ARL 4K — vivid base layer */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_0%,rgba(249,115,22,0.25),transparent_55%),linear-gradient(160deg,#2a1c10,#0c0c0c)]" />
          <span className="absolute right-3 top-3 rounded bg-primary/90 px-2 py-1 text-[0.6rem] font-bold tracking-widest text-primary-foreground">
            ARL 4K
          </span>

          {/* Standard — muted layer, clipped to the slider position */}
          <div
            className="absolute inset-0 bg-[linear-gradient(160deg,#1a1a1a,#0a0a0a)] grayscale"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <span className="absolute left-3 top-3 rounded bg-white/10 px-2 py-1 text-[0.6rem] font-bold tracking-widest text-white/70">
              STANDARD
            </span>
          </div>

          {/* Bottom labels */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex items-center justify-around text-base font-semibold text-white/70 sm:text-xl">
            <span>Standard</span>
            <span className="text-foreground">ARL 4K</span>
          </div>

          {/* Divider + handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-px bg-white/80"
            style={{ left: `${pos}%` }}
          >
            <span className="absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white/90 bg-black/50 backdrop-blur-sm">
              <span className="text-xs text-white">⟷</span>
            </span>
          </div>

          {/* Range control overlay */}
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Compare standard versus ARL 4K"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </Reveal>
    </SectionShell>
  );
}
