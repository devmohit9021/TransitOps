import { createFileRoute } from "@tanstack/react-router";
import { Plus, Receipt } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { DataToolbar } from "@/components/app/data-toolbar";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { expenses, expenseBreakdown } from "@/lib/mock-data";
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";

export const Route = createFileRoute("/_app/expenses")({ component: ExpensesPage });

const monthly = [
  { m: "Feb", value: 820000 }, { m: "Mar", value: 940000 }, { m: "Apr", value: 890000 },
  { m: "May", value: 1010000 }, { m: "Jun", value: 1140000 }, { m: "Jul", value: 1220000 },
];

function ExpensesPage() {
  return (
    <ProtectedRoute permissions={["view:expenses"]}>
    <PageContainer>
      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard className="lg:col-span-2" title="Monthly expenses" description="Total operational cost" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthly} barSize={30}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis tickFormatter={(v) => "₹" + (v / 100000).toFixed(0) + "L"} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} formatter={(v: number) => "₹" + v.toLocaleString()} />
              <Bar dataKey="value" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
        <SectionCard title="Distribution" description="Where your money goes" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={expenseBreakdown} innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {expenseBreakdown.map((e, i) => (<Cell key={i} fill={e.fill} />))}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} formatter={(v: number) => `${v}%`} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      <SectionCard
        title="Expenses"
        description="Every operational spend, awaiting or approved"
        actions={
          <PermissionGuard permission="record:expenses">
            <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]"><Plus className="mr-1.5 h-4 w-4" />Add Expense</Button>
          </PermissionGuard>
        }
      >
        <div className="mb-4"><DataToolbar placeholder="Search expenses…" /></div>
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader><TableRow className="bg-secondary/40 hover:bg-secondary/40">
              <TableHead>Type</TableHead><TableHead>Vehicle</TableHead><TableHead>Trip</TableHead><TableHead>Vendor</TableHead><TableHead className="text-right">Amount</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {expenses.map((e) => (
                <TableRow key={e.id} className="hover:bg-secondary/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="grid h-7 w-7 place-items-center rounded-md bg-primary/10 text-primary"><Receipt className="h-3.5 w-3.5" /></div>
                      <span className="text-sm font-medium">{e.type}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{e.vehicleNumber}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{e.tripNumber ?? "—"}</TableCell>
                  <TableCell className="text-sm">{e.vendor}</TableCell>
                  <TableCell className="text-right font-mono text-xs font-medium">₹{e.amount.toLocaleString()}</TableCell>
                  <TableCell><StatusBadge status={e.status} /></TableCell>
                  <TableCell className="text-sm">{e.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </SectionCard>
    </PageContainer>
    </ProtectedRoute>
  );
}