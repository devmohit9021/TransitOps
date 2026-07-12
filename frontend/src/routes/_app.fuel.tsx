import { createFileRoute } from "@tanstack/react-router";
import { Plus, Fuel } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { DataToolbar } from "@/components/app/data-toolbar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { RecordFuelDialog } from "@/components/app/record-fuel-dialog";

export const Route = createFileRoute("/_app/fuel")({ component: FuelPage });

const trend = [
  { d: "Wk 1", cost: 82000, mileage: 4.4 },
  { d: "Wk 2", cost: 91500, mileage: 4.2 },
  { d: "Wk 3", cost: 88400, mileage: 4.5 },
  { d: "Wk 4", cost: 96800, mileage: 4.3 },
  { d: "Wk 5", cost: 93200, mileage: 4.6 },
  { d: "Wk 6", cost: 102400, mileage: 4.4 },
];

const effByVehicle = [
  { v: "TX-8842", km: 4.3 },
  { v: "TX-8843", km: 4.6 },
  { v: "TX-3388", km: 3.9 },
  { v: "TX-5567", km: 12.6 },
  { v: "TX-6612", km: 13.1 },
  { v: "TX-9910", km: 3.4 },
  { v: "TX-4421", km: 4.4 },
];

function FuelPage() {
  const { data, isLoading } = useQuery({ queryKey: ["fuel"], queryFn: () => api.get<any>("/fuel?limit=100") });
  const fuelLogs = Array.isArray(data) ? data : [];

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading fuel logs...</div>;

  return (
    <ProtectedRoute permissions={["view:fuel"]}>
    <PageContainer>
      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard title="Fuel cost trend" description="Weekly spend, ₹" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend}>
              <defs><linearGradient id="fc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
              </linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} />
              <Area type="monotone" dataKey="cost" stroke="var(--color-chart-1)" strokeWidth={2.5} fill="url(#fc)" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>
        <SectionCard title="Average mileage" description="Fleet, km/L" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} domain={[3, 5]} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} />
              <Line type="monotone" dataKey="mileage" stroke="var(--color-chart-2)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>
        <SectionCard title="Vehicle fuel efficiency" description="km per litre" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={effByVehicle} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="v" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="km" fill="var(--color-chart-4)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      <SectionCard
        title="Fuel logs"
        description="Every refuel across the fleet"
        actions={
          <PermissionGuard permission="create:fuel">
            <RecordFuelDialog />
          </PermissionGuard>
        }
      >
        <div className="mb-4"><DataToolbar placeholder="Search fuel logs…" /></div>
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader><TableRow className="bg-secondary/40 hover:bg-secondary/40">
              <TableHead>Vehicle</TableHead><TableHead>Driver</TableHead><TableHead>Quantity</TableHead><TableHead>Price / L</TableHead><TableHead>Cost</TableHead><TableHead>Mileage</TableHead><TableHead>Date</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {fuelLogs.length === 0 && <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No fuel logs found.</TableCell></TableRow>}
              {fuelLogs.map((f: any) => (
                <TableRow key={f.id} className="hover:bg-secondary/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Fuel className="h-3.5 w-3.5 text-[color:var(--warning)]" />
                      <span className="font-mono text-xs">{f.vehicle?.vehicleNo || "—"}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{f.driver?.name || "—"}</TableCell>
                  <TableCell className="text-sm">{f.quantity} L</TableCell>
                  <TableCell className="font-mono text-xs">₹{f.pricePerLiter}</TableCell>
                  <TableCell className="font-mono text-xs font-medium">₹{(f.totalCost || 0).toLocaleString()}</TableCell>
                  <TableCell className="text-sm">{(f.odometer / 1000).toFixed(1)} km/L</TableCell>
                  <TableCell className="text-sm">{new Date(f.date).toLocaleDateString()}</TableCell>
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