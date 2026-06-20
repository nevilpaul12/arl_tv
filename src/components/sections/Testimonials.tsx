import { Heading, Text, Star } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { Reveal } from "@/components/landing/Reveal";

const REVIEWS = [
  {
    quote:
      "The color accuracy on the Series X is unlike anything I've seen in a consumer display. It's become my primary reference monitor for final color grading.",
    name: "Marcus Thorne",
    role: "Cinematic Director",
  },
  {
    quote:
      "ARL has finally solved the motion blur issue for high-stakes gaming. The 240Hz boost on the Series G is a total game-changer for competitive play.",
    name: "Elena Rodriguez",
    role: "Pro Gamer & Tech Reviewer",
  },
  {
    quote:
      "The depth of the blacks on the OLED series creates a three-dimensional effect that makes you feel like you're looking through a window.",
    name: "Sarah Jenkins",
    role: "Visual Arts Curator",
  },
];

/** Section 9 — Voices of Precision (testimonials). */
export function Testimonials() {
  return (
    <SectionShell id="voices" innerClassName="p-6 sm:p-10 lg:p-14">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <Heading as="h2" size="h2" className="font-bold uppercase tracking-tight">
            Voices of <em className="italic text-primary">Precision</em>
          </Heading>
        </Reveal>
        <Reveal delay={100}>
          <Text tone="muted" className="mt-3">
            Hear from the professionals who demand nothing less than perfection.
          </Text>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {REVIEWS.map((review, i) => (
          <Reveal
            key={review.name}
            delay={i * 100}
            className="surface-card flex flex-col p-6 text-center"
          >
            <span className="mx-auto h-14 w-14 rounded-full border border-primary/40 bg-[radial-gradient(circle_at_50%_30%,#3a2410,#0c0c0c)]" />
            <div className="mt-4 flex justify-center gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="fill-current" />
              ))}
            </div>
            <Text size="sm" tone="muted" className="mt-4 grow italic">
              &ldquo;{review.quote}&rdquo;
            </Text>
            <div className="mt-5 font-bold text-foreground">{review.name}</div>
            <div className="eyebrow mt-1">{review.role}</div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
