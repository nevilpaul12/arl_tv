import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("", {
  variants: {
    size: {
      lead: "text-lg sm:text-xl leading-relaxed",
      base: "text-base leading-relaxed",
      sm: "text-sm leading-relaxed",
      caption: "text-xs",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
    },
  },
  defaultVariants: {
    size: "base",
    tone: "default",
  },
});

type TextProps = React.HTMLAttributes<HTMLParagraphElement> &
  VariantProps<typeof textVariants> & {
    as?: React.ElementType;
  };

export function Text({
  as: Comp = "p",
  size,
  tone,
  className,
  ...props
}: TextProps) {
  return (
    <Comp className={cn(textVariants({ size, tone }), className)} {...props} />
  );
}
