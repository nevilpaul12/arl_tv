"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
  /** Stagger delay in ms — handy for sequencing items in a row. */
  delay?: number;
};

/**
 * Zero-dependency scroll-reveal. Adds `is-visible` once the element enters the
 * viewport (one-shot), driving the fade-up transition defined in globals.css.
 * Reduced-motion users get the content immediately (handled in CSS).
 */
export function Reveal({
  as: Comp = "div",
  delay = 0,
  className,
  style,
  children,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Comp
      ref={ref as React.Ref<HTMLElement>}
      data-reveal=""
      className={cn(className)}
      style={
        { "--reveal-delay": `${delay}ms`, ...style } as React.CSSProperties
      }
      {...props}
    >
      {children}
    </Comp>
  );
}
