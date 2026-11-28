import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Toggle as TogglePrimitive } from "radix-ui"

const toggleVariants = cva(
  "group/toggle inline-flex shrink-0 items-center justify-center gap-1.5 font-semibold whitespace-nowrap text-ink transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "rounded-control hover:bg-muted data-[state=on]:bg-muted",
        /** A painted board on the jute that turns teal when picked: a mini-game. */
        tile: "rounded-card border-[2.5px] border-ink bg-cream shadow-sticker active:translate-y-[3px] active:shadow-sticker-pressed data-[state=on]:bg-teal data-[state=on]:text-cream",
      },
      size: {
        default: "h-9.5 px-3.5 text-13",
        sm: "h-9 px-3 text-13",
        lg: "h-10.5 px-3.5 text-13",
        /** The two-line day tile. */
        tall: "h-17.5 flex-col gap-0.5 px-1 text-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
