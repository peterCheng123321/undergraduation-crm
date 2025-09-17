import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  // Base styles
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive select-none motion-safe:active:scale-[.98] motion-safe:hover:-translate-y-px",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
        // Additional tones for modern CRM UIs
        success: "bg-emerald-600 text-white shadow-xs hover:bg-emerald-600/90",
        warning: "bg-amber-500 text-white shadow-xs hover:bg-amber-500/90",
        info: "bg-sky-600 text-white shadow-xs hover:bg-sky-600/90",
        soft: "bg-muted text-foreground/80 hover:bg-muted/80",
      },
      size: {
        xs: "h-7 rounded-md px-3 has-[>svg]:px-2.5 text-[13px]",
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        xl: "h-12 rounded-md px-7 text-base",
        icon: "size-9",
        iconSm: "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
      asChild?: boolean
      loading?: boolean
      block?: boolean
      pill?: boolean
      elevated?: boolean
      loaderPosition?: "left" | "right" | "center"
    }
>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      block = false,
      pill = false,
      elevated = false,
      loaderPosition = "left",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"

    // If asChild is requested, render Slot directly and don't inject loaders to avoid Fragment issues.
    if (asChild) {
      return (
        <Comp
          ref={ref as any}
          aria-busy={loading || undefined}
          aria-live={loading ? "polite" : undefined}
          aria-disabled={disabled || loading || undefined}
          className={cn(
            buttonVariants({ variant, size }),
            block && "w-full",
            pill && "rounded-full",
            elevated && "shadow-md hover:shadow-lg",
            (disabled || loading) && "pointer-events-none opacity-50",
            className
          )}
          {...props}
        >
          {children}
        </Comp>
      )
    }

    // Default native button rendering
    return (
      <Comp
        ref={ref as any}
        aria-busy={loading || undefined}
        aria-live={loading ? "polite" : undefined}
        disabled={disabled || loading}
        className={cn(
          buttonVariants({ variant, size }),
          block && "w-full",
          pill && "rounded-full",
          elevated && "shadow-md hover:shadow-lg",
          className
        )}
        {...props}
      >
        {loading && loaderPosition === "left" && (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        )}
        {loaderPosition !== "center" && children}
        {loading && loaderPosition === "right" && (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        )}
        {loading && loaderPosition === "center" && (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        )}
      </Comp>
    )
  }
)

Button.displayName = "Button"

export { Button, buttonVariants }
