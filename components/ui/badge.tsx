import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "production" | "mvp" | "development" | "study" | "secondary"
}

const variantStyles: Record<string, string> = {
  default:
    "border-border bg-muted text-muted-foreground",
  production:
    "border-green-500/30 bg-green-500/10 text-green-400",
  mvp:
    "border-purple-500/30 bg-purple-500/10 text-purple-400",
  development:
    "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
  study:
    "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
  secondary:
    "border-secondary/30 bg-secondary/10 text-secondary",
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium font-mono transition-colors",
          variantStyles[variant] || variantStyles.default,
          className,
        )}
        {...props}
      />
    )
  },
)
Badge.displayName = "Badge"

export { Badge }
