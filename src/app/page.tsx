import { SmoothScroll } from "@/components/landing/SmoothScroll";
import { Navbar } from "@/components/landing/Navbar";
import {
  Hero,
  Story,
  Features,
  PrecisionFrame,
  Innovation,
  ClaritySlider,
  Quote,
  Lineup,
  Testimonials,
  Contact,
  Footer,
} from "@/components/sections";

/**
 * ARL TV — landing page.
 *
 * Scoped to the cinematic black + orange palette via `data-theme="landing"`
 * (other pages stay on the neutral grey/white base). Section 1 is full-bleed;
 * every section after it sits 12px off the page body via the `gap-3`/SectionShell
 * inset. Lenis adds smooth wheel scrolling; sections fade up via <Reveal>.
 */
export default function LandingPage() {
  return (
    <div data-theme="landing" className="min-h-dvh bg-background text-foreground">
      <SmoothScroll>
        <main className="flex flex-col gap-3 pb-6">
          <Hero />
          <Story />
          <Features />
          <PrecisionFrame />
          <Innovation />
          <ClaritySlider />
          <Quote />
          <Lineup />
          <Testimonials />
          <Contact />
          <Footer />
        </main>
        <Navbar />
      </SmoothScroll>
    </div>
  );
}
