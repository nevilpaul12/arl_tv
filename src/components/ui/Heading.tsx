import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const headingVariants = cva("font-semibold tracking-tight text-foreground", {
  variants: {
    size: {
      display: "text-5xl sm:text-display font-bold",
      h1: "text-4xl sm:text-5xl font-bold",
      h2: "text-3xl sm:text-4xl",
      h3: "text-2xl sm:text-3xl",
      h4: "text-xl sm:text-2xl",
      h5: "text-lg sm:text-xl",
    },
  },
  defaultVariants: {
    size: "h2",
  },
});

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> &
  VariantProps<typeof headingVariants> & {
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  };

/**
 * Typographic heading. `as` controls the semantic tag (SEO/accessibility),
 * `size` controls the visual scale — keep them independent.
 */
export function Heading({
  as: Comp = "h2",
  size,
  className,
  ...props
}: HeadingProps) {
  return (
    <Comp className={cn(headingVariants({ size }), className)} {...props} />
  );
}
