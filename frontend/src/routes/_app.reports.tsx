import { createFileRoute } from "@tanstack/react-router";
import { Truck, Users, Route as RouteIcon, Receipt, Fuel, Wrench, IndianRupee, Eye, Download, FileDown, Printer } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export const Route = createFileRoute("/_app/reports")({ component: ReportsPage });

const reports = [
  { icon: Truck, title: "Vehicle Report", desc: "Utilization, availability, cost per km, aging", tone: "primary" },
  { icon: Users, title: "Driver Report", desc: "Safety scores, hours, compliance, trip volume", tone: "success" },
  { icon: RouteIcon, title: "Trip Report", desc: "Route profitability, on-time delivery, exceptions", tone: "primary" },
  { icon: Receipt, title: "Expense Report", desc: "Categorized spend, approvals, reconciliation", tone: "warning" },
  { icon: Fuel, title: "Fuel Report", desc: "Consumption, mileage variance, top consumers", tone: "warning" },
  { icon: Wrench, title: "Maintenance Report", desc: "Downtime, cost by workshop, MTBF trends", tone: "danger" },
  { icon: IndianRupee, title: "Revenue Report", desc: "Client revenue, margins, receivables aging", tone: "success" },
] as const;

const toneMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-[oklch(0.68_0.16_155/0.15)] text-[color:var(--success)]",
  warning: "bg-[oklch(0.78_0.16_65/0.15)] text-[color:var(--warning)]",
  danger: "bg-destructive/10 text-destructive",
};

function ReportsPage() {
  return (
    <PageContainer>
      <SectionCard title="Business reports" description="Generate, export and print operational and financial reports">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reports.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group flex flex-col rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
            >
              <div className={`grid h-11 w-11 place-items-center rounded-xl ${toneMap[r.tone]}`}>
                <r.icon className="h-5 w-5" />
              </div>
              <div className="mt-4 text-base font-semibold tracking-tight">{r.title}</div>
              <p className="mt-1 text-xs text-muted-foreground">{r.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
                <Button size="sm" variant="outline" className="h-8"><Eye className="mr-1.5 h-3.5 w-3.5" />View</Button>
                <Button size="sm" variant="outline" className="h-8"><FileDown className="mr-1.5 h-3.5 w-3.5" />PDF</Button>
                <Button size="sm" variant="outline" className="h-8"><Download className="mr-1.5 h-3.5 w-3.5" />CSV</Button>
                <Button size="sm" variant="ghost" className="h-8"><Printer className="mr-1.5 h-3.5 w-3.5" />Print</Button>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </PageContainer>
  );
}