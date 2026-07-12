import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function StatCard({
  label,
  value,
  icon: Icon,
  change,
  trend = "up",
  tone = "primary",
  suffix,
  delay = 0,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  trend?: "up" | "down";
  tone?: "primary" | "success" | "warning" | "danger" | "neutral";
  suffix?: string;
  delay?: number;
}) {
  const toneMap = {
    primary: "bg-primary/10 text-primary",
    success: "bg-[oklch(0.68_0.16_155/0.12)] text-[color:var(--success)]",
    warning: "bg-[oklch(0.78_0.16_65/0.15)] text-[color:var(--warning)]",
    danger: "bg-destructive/10 text-destructive",
    neutral: "bg-muted text-muted-foreground",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="group relative overflow-hidden rounded-xl border-border/60 shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-soft)]">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <div className="text-2xl font-semibold tracking-tight">{value}</div>
                {suffix && <span className="text-sm font-medium text-muted-foreground">{suffix}</span>}
              </div>
              {change && (
                <div className={cn("mt-2 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[11px] font-medium", trend === "up" ? "bg-[oklch(0.68_0.16_155/0.12)] text-[color:var(--success)]" : "bg-destructive/10 text-destructive")}>
                  {trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {change}
                </div>
              )}
            </div>
            <div className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-lg transition-transform group-hover:scale-105", toneMap[tone])}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}