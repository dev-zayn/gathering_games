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
        /** A paper tile on an ink outline that the lamp lights when picked: a role dealt or not. */
        tile: "rounded-control border-2 border-ink bg-paper-lit text-ink-soft data-[state=on]:bg-lamp data-[state=on]:text-ink data-[state=on]:shadow-edge-lamp-deep",
      },
      size: {
        default: "h-9.5 px-3.5 text-13",
        sm: "h-9 px-3 text-13",
        lg: "h-10.5 px-3.5 text-13",
        /** A two-line tile: a title over a note. */
        tall: "h-16 flex-col gap-0.5 px-1 text-12",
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
