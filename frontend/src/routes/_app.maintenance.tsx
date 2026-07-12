import { createFileRoute } from "@tanstack/react-router";
import { Plus, Wrench, Building2, IndianRupee, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { toast } from "sonner";
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";
import { ScheduleMaintenanceDialog } from "@/components/app/schedule-maintenance-dialog";

export const Route = createFileRoute("/_app/maintenance")({ component: MaintenancePage });

function MaintenancePage() {
  const { data, isLoading } = useQuery({ queryKey: ["maintenance"], queryFn: () => api.get<any>("/maintenance?limit=100") });
  const maintenance = Array.isArray(data) ? data : [];

  const inProgress = maintenance.filter((m: any) => m.status === 'IN_PROGRESS').length;
  const scheduled = maintenance.filter((m: any) => m.status === 'SCHEDULED').length;
  const completed = maintenance.filter((m: any) => m.status === 'COMPLETED').length;

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading maintenance records...</div>;

  return (
    <ProtectedRoute permissions={["view:maintenance"]}>
    <PageContainer>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { l: "In progress", v: inProgress, tone: "bg-primary/10 text-primary" },
          { l: "Scheduled", v: scheduled, tone: "bg-[oklch(0.78_0.16_65/0.15)] text-[color:var(--warning)]" },
          { l: "Completed", v: completed, tone: "bg-[oklch(0.68_0.16_155/0.15)] text-[color:var(--success)]" },
        ].map((s) => (
          <div key={s.l} className="rounded-xl border bg-card p-4">
            <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{s.l}</div>
            <div className={`mt-2 inline-flex items-center gap-2 rounded-lg px-2 py-1 text-2xl font-semibold tracking-tight ${s.tone}`}>{s.v}</div>
          </div>
        ))}
      </div>

      <SectionCard
        title="Maintenance schedule"
        description="All service records across the fleet"
        actions={
          <PermissionGuard permission="schedule:maintenance">
          <ScheduleMaintenanceDialog />
          </PermissionGuard>
        }
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {maintenance.length === 0 && <div className="p-8 text-center text-sm text-muted-foreground col-span-full border border-dashed rounded-lg">No maintenance records found.</div>}
          {maintenance.map((m: any, i: number) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[oklch(0.78_0.16_65/0.15)] text-[color:var(--warning)]">
                  <Wrench className="h-5 w-5" />
                </div>
                <StatusBadge status={m.status} />
              </div>
              <div className="mt-3">
                <div className="text-sm font-semibold">{m.serviceType}</div>
                <div className="text-[11px] text-muted-foreground">Vehicle · <span className="font-mono">{m.vehicle?.vehicleNo || m.vehicle?.registrationNo}</span></div>
              </div>
              <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2"><Building2 className="h-3.5 w-3.5" />{m.workshop || 'Workshop'}</div>
                <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5" />{new Date(m.startDate).toLocaleDateString()} → {new Date(m.endDate).toLocaleDateString()}</div>
                <div className="flex items-center gap-2"><IndianRupee className="h-3.5 w-3.5" /><span className="font-medium text-foreground">₹{(m.cost || 0).toLocaleString()}</span></div>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </PageContainer>
    </ProtectedRoute>
  );
}