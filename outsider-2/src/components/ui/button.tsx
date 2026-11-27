import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/** A sticker key: an ink outline, a hard ink shadow straight down that the press sinks into. */
const KEY =
  "border-[2.5px] border-ink shadow-sticker active:not-aria-[haspopup]:translate-y-[3px] active:not-aria-[haspopup]:shadow-sticker-pressed"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-button bg-clip-padding font-display whitespace-nowrap transition outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        /** The hand's reach — saffron with ink type («ابدأ», «شفتها»). */
        default: cn(KEY, "bg-saffron text-ink hover:bg-saffron-lit disabled:bg-paper-deep disabled:text-ink-faint disabled:opacity-100"),
        /** What the insiders know, a yes — mint. */
        mint: cn(KEY, "bg-mint text-paper hover:bg-mint-lit"),
        /** An accusation, the end of something — pomegranate. */
        pome: cn(KEY, "bg-pome text-paper hover:bg-pome-lit"),
        /** A quiet sticker on the floor. */
        paper: cn(KEY, "bg-paper text-ink hover:bg-paper-deep"),
        /** A choice among choices: paper until it is the one. */
        outline: cn(KEY, "bg-paper text-ink aria-pressed:bg-indigo aria-pressed:text-paper"),
        ghost: "text-ink hover:bg-paper-deep aria-expanded:bg-paper-deep",
        link: "h-auto rounded-none px-0 font-sans text-indigo underline-offset-4 hover:underline",
      },
      size: {
        /** 44px — the smallest comfortable tap target. */
        default: "h-11 gap-2 px-4 text-15",
        sm: "h-10 gap-1.5 px-3 text-14 [&_svg:not([class*='size-'])]:size-4",
        /** 52px — a turn's keys. */
        lg: "h-13 gap-2 px-5 text-17",
        /** 60px — the one big key of a screen. */
        xl: "h-15 gap-2.5 px-6 text-20 [&_svg:not([class*='size-'])]:size-6",
        icon: "size-11",
        "icon-lg": "size-13 [&_svg:not([class*='size-'])]:size-6",
        /** An inline text action inside a row. */
        inline: "h-auto gap-1 p-0 text-13",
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
