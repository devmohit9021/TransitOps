import { createFileRoute } from "@tanstack/react-router";
import { Plus, Receipt } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { DataToolbar } from "@/components/app/data-toolbar";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { RecordExpenseDialog } from "@/components/app/record-expense-dialog";

export const Route = createFileRoute("/_app/expenses")({ component: ExpensesPage });

const monthly = [
  { m: "Feb", value: 820000 }, { m: "Mar", value: 940000 }, { m: "Apr", value: 890000 },
  { m: "May", value: 1010000 }, { m: "Jun", value: 1140000 }, { m: "Jul", value: 1220000 },
];

function ExpensesPage() {
  const { data: expData, isLoading } = useQuery({ queryKey: ["expenses"], queryFn: () => api.get<any>("/expenses?limit=100") });
  const { data: breakdownData } = useQuery({ queryKey: ["expenses", "breakdown"], queryFn: () => api.get<any[]>("/expenses/breakdown") });

  const expenses = Array.isArray(expData) ? expData : [];
  const expenseData = breakdownData?.map((b, i) => ({ name: b.category, value: b._sum.amount, fill: `hsl(var(--chart-${(i % 5) + 1}))` })) || [];

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading expenses...</div>;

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
              <Pie data={expenseData} innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value" nameKey="name">
                {expenseData.map((e: any, i: number) => (<Cell key={i} fill={e.fill} />))}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} formatter={(v: number) => `₹${v.toLocaleString()}`} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      <SectionCard
        title="Expenses"
        description="Every operational spend, awaiting or approved"
        actions={
          <PermissionGuard permission="create:expenses">
            <RecordExpenseDialog />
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
              {expenses.length === 0 && <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No expenses found.</TableCell></TableRow>}
              {expenses.map((e: any) => (
                <TableRow key={e.id} className="hover:bg-secondary/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="grid h-7 w-7 place-items-center rounded-md bg-primary/10 text-primary"><Receipt className="h-3.5 w-3.5" /></div>
                      <span className="text-sm font-medium">{e.category}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{e.vehicle?.vehicleNo || "—"}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{e.trip?.tripNumber || "—"}</TableCell>
                  <TableCell className="text-sm">{e.description || "—"}</TableCell>
                  <TableCell className="text-right font-mono text-xs font-medium">₹{e.amount.toLocaleString()}</TableCell>
                  <TableCell><StatusBadge status="completed" /></TableCell>
                  <TableCell className="text-sm">{new Date(e.date).toLocaleDateString()}</TableCell>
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