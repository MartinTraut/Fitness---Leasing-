import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

export const buttonVariants = cva(
  "rund inline-flex max-w-full shrink-0 items-center justify-center gap-2.5 text-center font-semibold sm:whitespace-nowrap transition-[background-color,color,box-shadow,scale] duration-200 ease-griff active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[1.15em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        haupt: "bg-laub text-graphit hover:bg-laub-hell",
        linie:
          "text-graphit shadow-[inset_0_0_0_1.5px_var(--graphit)] hover:bg-graphit hover:text-weiss",
      },
      size: {
        normal: "min-h-12 px-6 text-base",
        gross: "min-h-14 px-7 text-[1.0625rem]",
        klein: "min-h-11 px-5 text-[0.9375rem]",
      },
    },
    defaultVariants: { variant: "haupt", size: "normal" },
  }
)

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
