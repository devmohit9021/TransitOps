import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  Truck, CheckCircle2, Route as RouteIcon, Wrench, Users, Activity, IndianRupee,
  TrendingDown, Plus, UserPlus, MapPinned, ReceiptText, ArrowRight, AlertTriangle, Clock, FileBarChart,
} from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { StatCard } from "@/components/app/stat-card";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AddVehicleDialog } from "@/components/app/add-vehicle-dialog";
import { ScheduleMaintenanceDialog } from "@/components/app/schedule-maintenance-dialog";
import { AddDriverDialog } from "@/components/app/add-driver-dialog";
import { CreateTripDialog } from "@/components/app/create-trip-dialog";
import { RecordExpenseDialog } from "@/components/app/record-expense-dialog";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/_app/dashboard")({ component: DashboardRouter });

function fmt(n: number) {
  return "₹" + (n / 100000).toFixed(1) + "L";
}

function DashboardRouter() {
  const { user } = useAuth();
  
  if (!user) return null;

  switch (user.role) {
    case "FLEET_MANAGER": return <FleetManagerDashboard />;
    case "DISPATCHER": return <DispatcherDashboard />;
    case "SAFETY_OFFICER": return <SafetyOfficerDashboard />;
    case "FINANCIAL_ANALYST": return <FinancialAnalystDashboard />;
    default: return null;
  }
}

// FLEET MANAGER DASHBOARD
// ----------------------------------------------------------------------------
function FleetManagerDashboard() {
  const { data: kpis, isLoading } = useQuery({ queryKey: ["kpis"], queryFn: () => api.get<any>("/dashboard/kpis") });
  const { data: maintenance } = useQuery({ queryKey: ["maintenance", "upcoming"], queryFn: () => api.get<any>("/maintenance?status=SCHEDULED&limit=5") });

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading dashboard data...</div>;

  const fleet = kpis?.fleet || { total: 0, available: 0, inShop: 0, retired: 0 };
  const upcomingMaintenance = maintenance?.records || [];

  return (
    <PageContainer>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Fleet Dashboard</h2>
          <p className="text-muted-foreground">Monitor vehicle health and maintenance.</p>
        </div>
        <div className="flex gap-2">
          <AddVehicleDialog>
            <Button><Plus className="mr-2 h-4 w-4" /> Add Vehicle</Button>
          </AddVehicleDialog>
          <ScheduleMaintenanceDialog>
            <Button variant="outline"><Wrench className="mr-2 h-4 w-4" /> Schedule Maintenance</Button>
          </ScheduleMaintenanceDialog>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Total Fleet" value={fleet.total} icon={Truck} tone="primary" />
        <StatCard label="Available" value={fleet.available} icon={CheckCircle2} tone="success" />
        <StatCard label="Under Maintenance" value={fleet.inShop} icon={Wrench} tone="warning" />
        <StatCard label="Retired" value={fleet.retired} icon={Activity} tone="danger" />
      </div>

      <SectionCard title="Upcoming maintenance" description="Scheduled service records" className="mb-6">
        <ul className="space-y-3">
          {upcomingMaintenance.length === 0 && <p className="text-sm text-muted-foreground">No upcoming maintenance.</p>}
          {upcomingMaintenance.map((m: any) => (
            <li key={m.id} className="flex items-start justify-between gap-3 rounded-lg border border-border/60 bg-secondary/30 p-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Wrench className="h-3.5 w-3.5 text-[color:var(--warning)]" />
                  {m.vehicle?.vehicleNo || m.vehicle?.registrationNo}
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground">{m.workshop || 'Workshop'} · {new Date(m.startDate).toLocaleDateString()}</div>
              </div>
              <StatusBadge status={m.status} />
            </li>
          ))}
        </ul>
      </SectionCard>
    </PageContainer>
  );
}

// ----------------------------------------------------------------------------
// DISPATCHER DASHBOARD
// ----------------------------------------------------------------------------
function DispatcherDashboard() {
  const { data: kpis, isLoading } = useQuery({ queryKey: ["kpis"], queryFn: () => api.get<any>("/dashboard/kpis") });

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading dashboard data...</div>;
  const trips = kpis?.trips || { active: 0, completedToday: 0, pending: 0 };
  const fleet = kpis?.fleet || { available: 0 };

  return (
    <PageContainer>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Dispatch Dashboard</h2>
          <p className="text-muted-foreground">Manage trips and routing.</p>
        </div>
        <div className="flex gap-2">
          <CreateTripDialog>
            <Button><MapPinned className="mr-2 h-4 w-4" /> Create Trip</Button>
          </CreateTripDialog>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Active Trips" value={trips.active} icon={Activity} tone="primary" />
        <StatCard label="Completed Today" value={trips.completedToday} icon={CheckCircle2} tone="success" />
        <StatCard label="Pending Trips" value={trips.pending} icon={Clock} tone="warning" />
        <StatCard label="Available Vehicles" value={fleet.available} icon={Truck} tone="success" />
      </div>

    </PageContainer>
  );
}

// ----------------------------------------------------------------------------
// SAFETY OFFICER DASHBOARD
// ----------------------------------------------------------------------------
function SafetyOfficerDashboard() {
  const { data: kpis, isLoading } = useQuery({ queryKey: ["kpis"], queryFn: () => api.get<any>("/dashboard/kpis") });
  const { data: alerts } = useQuery({ queryKey: ["license-alerts"], queryFn: () => api.get<any[]>("/drivers/license-alerts") });

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading dashboard data...</div>;

  const drivers = kpis?.drivers || { total: 0, available: 0, suspended: 0 };
  const licenseAlerts = alerts || [];

  return (
    <PageContainer>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Compliance Dashboard</h2>
          <p className="text-muted-foreground">Monitor driver safety and compliance.</p>
        </div>
        <div className="flex gap-2">
          <AddDriverDialog>
            <Button><UserPlus className="mr-2 h-4 w-4" /> Add Driver</Button>
          </AddDriverDialog>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Drivers Available" value={drivers.available} icon={Users} tone="success" />
        <StatCard label="Drivers Suspended" value={drivers.suspended} icon={AlertTriangle} tone="danger" />
        <StatCard label="Expired/Expiring soon" value={licenseAlerts.length} icon={Clock} tone="warning" />
        <StatCard label="Total Drivers" value={drivers.total} icon={Activity} tone="primary" />
      </div>

      <SectionCard title="License expiry alerts" description="Drivers with licenses expiring soon" className="mb-6">
        <ul className="space-y-3">
          {licenseAlerts.length === 0 && <p className="text-sm text-muted-foreground">No alerts.</p>}
          {licenseAlerts.map((d: any) => (
            <li key={d.id} className="flex items-start justify-between gap-3 rounded-lg border border-border/60 bg-secondary/30 p-3">
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[oklch(0.78_0.16_65/0.18)] text-[color:var(--warning)]">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{d.name}</div>
                  <div className="text-[11px] text-muted-foreground">{d.licenseNo} · exp {new Date(d.licenseExpiry).toLocaleDateString()}</div>
                </div>
              </div>
              <Button size="sm" variant="outline" className="h-7 text-xs">Renew</Button>
            </li>
          ))}
        </ul>
      </SectionCard>
    </PageContainer>
  );
}

// ----------------------------------------------------------------------------
// FINANCIAL ANALYST DASHBOARD
// ----------------------------------------------------------------------------
function FinancialAnalystDashboard() {
  const { data: kpis, isLoading } = useQuery({ queryKey: ["kpis"], queryFn: () => api.get<any>("/dashboard/kpis") });
  const { data: breakdown } = useQuery({ queryKey: ["expenses", "breakdown"], queryFn: () => api.get<any[]>("/expenses/breakdown") });

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading dashboard data...</div>;

  const finance = kpis?.finance || { totalFuelCost: 0, totalExpenses: 0 };
  const expenseData = breakdown?.map((b) => ({ name: b.category, value: b._sum.amount, fill: "var(--color-chart-1)" })) || [];

  return (
    <PageContainer>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Financial Dashboard</h2>
          <p className="text-muted-foreground">Monitor revenue and expenses.</p>
        </div>
        <div className="flex gap-2">
          <RecordExpenseDialog>
            <Button variant="outline"><ReceiptText className="mr-2 h-4 w-4" /> Record Expense</Button>
          </RecordExpenseDialog>
          <Button variant="outline"><FileBarChart className="mr-2 h-4 w-4" /> Export Report</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Total Fuel Cost" value={`₹${finance.totalFuelCost.toLocaleString()}`} icon={IndianRupee} tone="danger" />
        <StatCard label="Total Operational Cost" value={`₹${finance.totalExpenses.toLocaleString()}`} icon={TrendingDown} tone="warning" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Expense breakdown" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={expenseData} innerRadius={45} outerRadius={80} dataKey="value" nameKey="name">
                {expenseData.map((e: any, i: number) => (<Cell key={i} fill={`hsl(var(--chart-${(i % 5) + 1}))`} />))}
              </Pie>
              <Tooltip formatter={(v: number) => `₹${v.toLocaleString()}`} />
              <Legend iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </PageContainer>
  );
}