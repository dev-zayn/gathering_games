import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/** A key under the lamp: a solid face, an ink outline, and a hard edge in its own darker colour that the press sinks into. */
const EDGE_KEY =
  "border-2 border-ink active:not-aria-[haspopup]:translate-y-1 active:not-aria-[haspopup]:shadow-none"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-button border border-transparent bg-clip-padding font-display leading-none whitespace-nowrap transition outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        /** The key to press: the streetlamp's amber with ink type. */
        default: cn(
          EDGE_KEY,
          "bg-primary text-primary-foreground shadow-edge-lamp-deep hover:bg-lamp-lit disabled:bg-pane disabled:text-chalk-faint disabled:shadow-none disabled:opacity-100"
        ),
        /** The second way: newsprint. */
        paper: cn(EDGE_KEY, "bg-paper text-ink shadow-edge-paper-deep hover:bg-paper-lit"),
        /** The mafia's red: a vote against someone. */
        blood: cn(EDGE_KEY, "bg-blood text-paper-lit shadow-edge-blood-deep hover:bg-blood-lit"),
        /** A quiet round key on the night: leave, the rules, the role peek. */
        night: "border-2 border-chalk/25 bg-night-lit/85 text-chalk hover:bg-pane",
        /** Plain type on paper. */
        ghost: "text-ink hover:bg-muted aria-expanded:bg-muted",
        link: "h-auto rounded-none px-0 text-ink underline underline-offset-4",
      },
      size: {
        /** 44px: the smallest comfortable tap target. */
        default: "h-11 gap-2 px-4 text-17",
        sm: "h-10 gap-1.5 px-3 text-15 [&>svg:not([class*='size-'])]:size-4",
        /** 54px: a sheet's or a panel's main key. */
        lg: "h-13.5 gap-2 px-5 text-20",
        /** 64px: the one big key («سوّي غرفة», «وزّع الأدوار»). */
        xl: "h-16 gap-2.5 px-6 text-24 [&>svg:not([class*='size-'])]:size-6",
        icon: "size-11 rounded-full",
        "icon-lg": "size-12 rounded-full [&>svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
