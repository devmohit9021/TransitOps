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
import {
  monthlyTrips, revenueOverview, fuelConsumption, vehicleStatusDist, driverStatusDist,
  expenseBreakdown, recentActivity, upcomingMaintenance, licenseAlerts,
} from "@/lib/mock-data";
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
  return (
    <PageContainer>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Fleet Dashboard</h2>
          <p className="text-muted-foreground">Monitor vehicle health and maintenance.</p>
        </div>
        <div className="flex gap-2">
          <Button><Plus className="mr-2 h-4 w-4" /> Add Vehicle</Button>
          <Button variant="outline"><Wrench className="mr-2 h-4 w-4" /> Schedule Maintenance</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Total Fleet" value={52} icon={Truck} tone="primary" />
        <StatCard label="Available" value={18} icon={CheckCircle2} tone="success" />
        <StatCard label="Under Maintenance" value={6} icon={Wrench} tone="warning" />
        <StatCard label="Retired" value={4} icon={Activity} tone="danger" />
      </div>

      <SectionCard title="Upcoming maintenance" description="Scheduled service in the next 14 days" className="mb-6">
        <ul className="space-y-3">
          {upcomingMaintenance.map((m) => (
            <li key={m.id} className="flex items-start justify-between gap-3 rounded-lg border border-border/60 bg-secondary/30 p-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Wrench className="h-3.5 w-3.5 text-[color:var(--warning)]" />
                  {m.vehicleNumber} · <span className="font-normal text-muted-foreground">{m.type}</span>
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground">{m.workshop} · {m.startDate} → {m.endDate}</div>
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
  return (
    <PageContainer>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Dispatch Dashboard</h2>
          <p className="text-muted-foreground">Manage trips and routing.</p>
        </div>
        <div className="flex gap-2">
          <Button><MapPinned className="mr-2 h-4 w-4" /> Create Trip</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Active Trips" value={24} icon={Activity} tone="primary" />
        <StatCard label="Completed Today" value={12} icon={CheckCircle2} tone="success" />
        <StatCard label="Pending Trips" value={5} icon={Clock} tone="warning" />
        <StatCard label="Available Vehicles" value={18} icon={Truck} tone="success" />
      </div>

      <SectionCard title="Monthly trips" contentClassName="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyTrips} barSize={22}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Bar dataKey="trips" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </SectionCard>
    </PageContainer>
  );
}

// ----------------------------------------------------------------------------
// SAFETY OFFICER DASHBOARD
// ----------------------------------------------------------------------------
function SafetyOfficerDashboard() {
  return (
    <PageContainer>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Compliance Dashboard</h2>
          <p className="text-muted-foreground">Monitor driver safety and compliance.</p>
        </div>
        <div className="flex gap-2">
          <Button><UserPlus className="mr-2 h-4 w-4" /> Add Driver</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Drivers Available" value={79} icon={Users} tone="success" />
        <StatCard label="Drivers Suspended" value={2} icon={AlertTriangle} tone="danger" />
        <StatCard label="Expired Licenses" value={3} icon={Clock} tone="warning" />
        <StatCard label="Avg Safety Score" value={94} icon={Activity} tone="primary" />
      </div>

      <SectionCard title="License expiry alerts" description="Drivers with licenses expiring soon" className="mb-6">
        <ul className="space-y-3">
          {licenseAlerts.map((d) => (
            <li key={d.id} className="flex items-start justify-between gap-3 rounded-lg border border-border/60 bg-secondary/30 p-3">
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[oklch(0.78_0.16_65/0.18)] text-[color:var(--warning)]">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{d.name}</div>
                  <div className="text-[11px] text-muted-foreground">{d.license} · exp {d.licenseExpiry}</div>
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
  return (
    <PageContainer>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Financial Dashboard</h2>
          <p className="text-muted-foreground">Monitor revenue and expenses.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><ReceiptText className="mr-2 h-4 w-4" /> Record Expense</Button>
          <Button variant="outline"><FileBarChart className="mr-2 h-4 w-4" /> Export Report</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Monthly Revenue" value="₹2.14 Cr" icon={IndianRupee} tone="success" />
        <StatCard label="Operational Cost" value="₹1.22 Cr" icon={TrendingDown} tone="warning" />
        <StatCard label="Net Profit" value="₹92.0 L" icon={Activity} tone="primary" />
        <StatCard label="Fuel Cost" value="₹48.2 L" icon={TrendingDown} tone="danger" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Expense breakdown" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={expenseBreakdown} innerRadius={45} outerRadius={80} dataKey="value">
                {expenseBreakdown.map((e, i) => (<Cell key={i} fill={e.fill} />))}
              </Pie>
              <Tooltip formatter={(v: number) => `${v}%`} />
              <Legend iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Fuel consumption" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fuelConsumption}>
              <defs>
                <linearGradient id="fuel" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-chart-3)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="var(--color-chart-3)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="week" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="liters" stroke="var(--color-chart-3)" fill="url(#fuel)" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </PageContainer>
  );
}