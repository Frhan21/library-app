import { cn } from "@/lib/utils"

type StatusType = "success" | "warning" | "danger" | "default" | "info"

interface StatusBadgeProps {
  status: string
  type?: StatusType
  className?: string
}

export function StatusBadge({ status, type = "default", className }: StatusBadgeProps) {
  const variants: Record<StatusType, string> = {
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
    danger: "bg-destructive/15 text-destructive",
    info: "bg-blue-500/15 text-blue-500",
    default: "bg-muted text-muted-foreground",
  }

  // Auto-detect type based on common status strings if type is default
  let currentType = type
  if (type === "default") {
    const s = status.toLowerCase()
    if (["active", "returned", "completed", "success"].includes(s)) currentType = "success"
    else if (["pending", "borrowed", "warning"].includes(s)) currentType = "warning"
    else if (["late", "overdue", "failed", "danger", "error"].includes(s)) currentType = "danger"
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        variants[currentType],
        className
      )}
    >
      {status}
    </span>
  )
}
