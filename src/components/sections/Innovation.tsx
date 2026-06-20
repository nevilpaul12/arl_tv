import { Heading, Text } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { MediaFrame } from "@/components/landing/MediaFrame";
import { Reveal } from "@/components/landing/Reveal";
import { cn } from "@/lib/utils";

function Tile({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={cn(
        "rounded-2xl border border-white/5 bg-gradient-to-br from-[#1d1206] to-[#100b06] p-6 transition-colors duration-300 hover:border-primary/30 sm:p-7",
        className
      )}
    >
      {children}
    </Reveal>
  );
}

/** Section 5 — Innovation in Every Pixel (bento grid). */
export function Innovation() {
  return (
    <SectionShell id="innovation" innerClassName="p-6 sm:p-10 lg:p-14">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <Heading as="h2" size="h2" className="font-bold">
            Innovation in Every <em className="italic text-primary">Pixel</em>
          </Heading>
        </Reveal>
        <Reveal delay={100}>
          <Text tone="muted" className="mt-3">
            Advanced technologies work seamlessly together to deliver stunning
            visuals, immersive audio, and intelligent performance.
          </Text>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {/* Neural Processor — wide */}
        <Tile className="lg:col-span-2">
          <div className="grid items-center gap-6 sm:grid-cols-2">
            <MediaFrame label="neural.jpg" className="aspect-[4/3]" />
            <div>
              <Heading as="h3" size="h4" className="font-bold">
                ARL Neural Processor
              </Heading>
              <Text size="sm" tone="muted" className="mt-3">
                Powered by advanced artificial intelligence, our proprietary
                processor analyzes and enhances every pixel in real-time for
                unprecedented clarity.
              </Text>
            </div>
          </div>
        </Tile>

        {/* Intuitive Motion — narrow */}
        <Tile delay={90}>
          <Heading as="h3" size="h4" className="font-bold">
            Intuitive Motion
          </Heading>
          <Text size="sm" tone="muted" className="mt-3">
            Navigate with a fluid, precise cursor—perfect for when standard arrow
            keys just aren&apos;t enough.
          </Text>
          <MediaFrame label="motion.jpg" className="mt-5" />
        </Tile>

        {/* Designed for Your Space — wide */}
        <Tile className="lg:col-span-2" delay={120}>
          <Heading as="h3" size="h4" className="font-bold">
            Designed for Your Space
          </Heading>
          <Text size="sm" tone="muted" className="mt-3 max-w-md">
            Ambient Art Mode transforms your display when not in use, with
            zero-gap wall integration.
          </Text>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <MediaFrame label="ambient-1.jpg" />
            <MediaFrame label="ambient-2.jpg" />
          </div>
        </Tile>

        {/* ARL Ecosystem — narrow */}
        <Tile delay={150}>
          <Heading as="h3" size="h4" className="font-bold">
            The ARL Ecosystem
          </Heading>
          <Text size="sm" tone="muted" className="mt-3">
            Seamlessly integrate multiple ARL screens into a lossless home
            theater for a unified experience.
          </Text>
          <MediaFrame label="ecosystem.jpg" className="mt-5" />
        </Tile>
      </div>
    </SectionShell>
  );
}
