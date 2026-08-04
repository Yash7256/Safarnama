import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

const ctaTransition =
  "transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"

function CtaButton({ className, children, ...props }) {
  return (
    <ButtonPrimitive
      data-slot="cta-button"
      className={cn(
        "group inline-flex h-[54px] shrink-0 select-none items-center justify-center gap-4 rounded-full bg-[#111111] pl-8 pr-2.5 text-base font-semibold tracking-[-0.02em] whitespace-nowrap text-white outline-none",
        "shadow-[0_8px_24px_rgba(0,0,0,0.12)]",
        ctaTransition,
        "hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-[0_14px_36px_rgba(0,0,0,0.18)]",
        "active:translate-y-px",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "flex size-[30px] shrink-0 items-center justify-center rounded-full bg-[#1E1E1E]",
          ctaTransition,
          "group-hover:scale-[1.04] group-hover:bg-[#262626] group-active:scale-100",
          "group-focus-visible:scale-[1.04]"
        )}
      >
        <ArrowRight
          className={cn("size-4", ctaTransition, "group-hover:translate-x-1")}
        />
      </span>
    </ButtonPrimitive>
  )
}

export { CtaButton }
