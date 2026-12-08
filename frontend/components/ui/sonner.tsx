"use client"

import { Toaster as Sonner } from "sonner"
import { CheckCircle2, AlertCircle, AlertTriangle, Info } from "lucide-react"

type ToasterProps = React.ComponentProps<typeof Sonner>

// The site is light-only: a "system" theme would show dark toasts on phones in dark mode
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      // sonner sets its own 8px radius variable, which beats the class below
      style={{ "--border-radius": "0.75rem" } as React.CSSProperties}
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-card group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:rounded-xl group-[.toaster]:shadow-[0_12px_32px_-12px_rgba(80,24,84,0.28)] group-[.toaster]:font-sans",
          title: "group-[.toast]:font-medium",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-secondary group-[.toast]:text-foreground",
        },
      }}
      icons={{
        success: <CheckCircle2 className="h-4 w-4 text-[#2f8a5f]" strokeWidth={1.75} />,
        error: <AlertCircle className="h-4 w-4 text-destructive" strokeWidth={1.75} />,
        warning: <AlertTriangle className="h-4 w-4 text-[#a8651e]" strokeWidth={1.75} />,
        info: <Info className="h-4 w-4 text-primary" strokeWidth={1.75} />,
      }}
      {...props}
    />
  )
}

export { Toaster }
