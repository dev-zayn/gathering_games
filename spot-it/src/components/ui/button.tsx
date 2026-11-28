import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/** A painted key: an ink outline, a hard ink shadow straight down that the press sinks into. */
const KEY =
  "border-[2.5px] border-ink shadow-sticker active:not-aria-[haspopup]:translate-y-[3px] active:not-aria-[haspopup]:shadow-sticker-pressed"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-button bg-clip-padding font-sign whitespace-nowrap transition outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        /** The hand's reach: a shop's teal door with cream lettering («العب», «يلا»). */
        default: cn(KEY, "bg-teal text-cream hover:bg-teal-lit disabled:bg-cream-deep disabled:text-ink-faint disabled:opacity-100"),
        /** Yours: turmeric with ink lettering (your run, your record). */
        turmeric: cn(KEY, "bg-turmeric text-ink hover:bg-turmeric-lit"),
        /** What hurts or ends something: sumac. */
        sumac: cn(KEY, "bg-sumac text-cream hover:bg-sumac-lit"),
        /** A quiet board on the jute. */
        cream: cn(KEY, "bg-cream text-ink hover:bg-cream-deep"),
        /** A choice among choices: cream until it is the one. */
        outline: cn(KEY, "bg-cream text-ink aria-pressed:bg-teal aria-pressed:text-cream"),
        ghost: "text-ink hover:bg-cream-deep aria-expanded:bg-cream-deep",
        link: "h-auto rounded-none px-0 font-sans text-teal-deep underline-offset-4 hover:underline",
      },
      size: {
        /** 44px — the smallest comfortable tap target. */
        default: "h-11 gap-2 px-4 text-17",
        sm: "h-10 gap-1.5 px-3 text-15 [&_svg:not([class*='size-'])]:size-4",
        /** 52px — a screen's keys. */
        lg: "h-13 gap-2 px-5 text-20",
        /** 60px — the one big key of a screen. */
        xl: "h-15 gap-2.5 px-6 text-24 [&_svg:not([class*='size-'])]:size-6",
        icon: "size-11",
        "icon-lg": "size-13 [&_svg:not([class*='size-'])]:size-6",
        /** An inline text action inside a row. */
        inline: "h-auto gap-1 p-0 text-15",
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
