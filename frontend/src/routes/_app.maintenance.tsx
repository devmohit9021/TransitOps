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
import { maintenance } from "@/lib/mock-data";
import { toast } from "sonner";
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";

export const Route = createFileRoute("/_app/maintenance")({ component: MaintenancePage });

function MaintenancePage() {
  return (
    <ProtectedRoute permissions={["view:maintenance"]}>
    <PageContainer>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { l: "In progress", v: 2, tone: "bg-primary/10 text-primary" },
          { l: "Scheduled", v: 2, tone: "bg-[oklch(0.78_0.16_65/0.15)] text-[color:var(--warning)]" },
          { l: "Completed this month", v: 6, tone: "bg-[oklch(0.68_0.16_155/0.15)] text-[color:var(--success)]" },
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
          <Dialog>
            <DialogTrigger asChild>
              <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
                <Plus className="mr-1.5 h-4 w-4" /> Schedule Maintenance
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Schedule maintenance</DialogTitle>
                <DialogDescription>Book a vehicle for service or repair.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5"><Label>Vehicle</Label>
                    <Select><SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">TX-8842 · Titan Hauler 01</SelectItem>
                        <SelectItem value="2">TX-2201 · Voyager Reefer 01</SelectItem>
                        <SelectItem value="3">TX-4421 · Titan Hauler 03</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5"><Label>Type</Label><Input placeholder="Brake service" /></div>
                </div>
                <div className="space-y-1.5"><Label>Workshop</Label><Input placeholder="Volvo Certified Pune" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5"><Label>Start date</Label><Input type="date" /></div>
                  <div className="space-y-1.5"><Label>End date</Label><Input type="date" /></div>
                </div>
                <div className="space-y-1.5"><Label>Estimated cost (₹)</Label><Input type="number" placeholder="34500" /></div>
                <div className="space-y-1.5"><Label>Notes</Label><Textarea rows={3} placeholder="Additional details for the workshop…" /></div>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button onClick={() => toast.success("Maintenance scheduled")}>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          </PermissionGuard>
        }
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {maintenance.map((m, i) => (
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
                <div className="text-sm font-semibold">{m.type}</div>
                <div className="text-[11px] text-muted-foreground">Vehicle · <span className="font-mono">{m.vehicleNumber}</span></div>
              </div>
              <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2"><Building2 className="h-3.5 w-3.5" />{m.workshop}</div>
                <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5" />{m.startDate} → {m.endDate}</div>
                <div className="flex items-center gap-2"><IndianRupee className="h-3.5 w-3.5" /><span className="font-medium text-foreground">₹{m.cost.toLocaleString()}</span></div>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </PageContainer>
    </ProtectedRoute>
  );
}