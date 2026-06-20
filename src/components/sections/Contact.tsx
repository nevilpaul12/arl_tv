"use client";

import { useState } from "react";
import { Heading, Text, Button, ChevronDown } from "@/components/ui";
import { SectionShell } from "@/components/landing/SectionShell";
import { Reveal } from "@/components/landing/Reveal";

const fieldClass =
  "w-full rounded-md border border-input bg-black/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";
const labelClass =
  "mb-2 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground";

/** Section 10 — Request a Private Screening (contact form). */
export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <SectionShell id="contact" innerClassName="p-6 sm:p-10 lg:p-14">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <span className="eyebrow">Bespoke Service</span>
        </Reveal>
        <Reveal delay={80}>
          <Heading as="h2" size="h2" className="mt-3 font-bold">
            Request a Private <em className="italic text-primary">Screening</em>
          </Heading>
        </Reveal>
        <Reveal delay={140}>
          <Text tone="muted" className="mt-3">
            Connect with an ARL specialist to bring cinematic excellence to your
            space.
          </Text>
        </Reveal>
      </div>

      <Reveal delay={180} className="mx-auto mt-10 max-w-3xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name
              </label>
              <input
                id="name"
                name="name"
                required
                placeholder="Enter your name"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="email@example.com"
                className={fieldClass}
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="product" className={labelClass}>
              Product of Interest
            </label>
            <div className="relative">
              <select
                id="product"
                name="product"
                className={`${fieldClass} appearance-none pr-10`}
                defaultValue="Series X85"
              >
                <option>Series X85</option>
                <option>Series O65</option>
                <option>Series G (Gaming)</option>
                <option>ARL Ecosystem</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="message" className={labelClass}>
              Message / Special Requests
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell us about your space..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={sent}
            className="mt-7 w-full font-semibold uppercase tracking-[0.15em] disabled:opacity-100"
          >
            {sent ? "Inquiry Received — We'll Be in Touch" : "Submit Inquiry"}
          </Button>
        </form>
      </Reveal>
    </SectionShell>
  );
}
