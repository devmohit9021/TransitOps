import { cn } from "@/lib/utils";

type Tone = "success" | "info" | "warning" | "danger" | "neutral";

const tones: Record<Tone, string> = {
  success: "bg-[oklch(0.68_0.16_155/0.12)] text-[color:var(--success)] ring-[oklch(0.68_0.16_155/0.25)]",
  info: "bg-primary/10 text-primary ring-primary/20",
  warning: "bg-[oklch(0.78_0.16_65/0.18)] text-[color:var(--warning)] ring-[oklch(0.78_0.16_65/0.35)]",
  danger: "bg-destructive/10 text-destructive ring-destructive/25",
  neutral: "bg-muted text-muted-foreground ring-border",
};

const map: Record<string, Tone> = {
  available: "success", active: "success", completed: "success", approved: "success",
  "on-trip": "info", "in-progress": "info", dispatched: "info",
  scheduled: "warning", "on-leave": "warning", pending: "warning", maintenance: "warning",
  draft: "neutral", inactive: "neutral",
  cancelled: "danger", rejected: "danger",
};

export function StatusBadge({ status }: { status: string }) {
  const tone = map[status.toLowerCase()] ?? "neutral";
  const label = status.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset", tones[tone])}>
      <span className={cn("h-1.5 w-1.5 rounded-full",
        tone === "success" && "bg-[color:var(--success)]",
        tone === "info" && "bg-primary",
        tone === "warning" && "bg-[color:var(--warning)]",
        tone === "danger" && "bg-destructive",
        tone === "neutral" && "bg-muted-foreground")} />
      {label}
    </span>
  );
}