import { createFileRoute } from "@tanstack/react-router";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, PolarAngleAxis } from "recharts";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api-client";

export const Route = createFileRoute("/_app/analytics")({ component: AnalyticsPage });

function AnalyticsPage() {
  const { data: revData } = useQuery({ queryKey: ["revenue-overview"], queryFn: () => api.get<any[]>("/dashboard/revenue-overview") });
  const { data: expData } = useQuery({ queryKey: ["expenses", "breakdown"], queryFn: () => api.get<any[]>("/expenses/breakdown") });
  const { data: analytics } = useQuery({ queryKey: ["analytics"], queryFn: () => api.get<any>("/dashboard/analytics") });
  const { data: kpis } = useQuery({ queryKey: ["kpis"], queryFn: () => api.get<any>("/dashboard/kpis") });

  const revenueOverview = revData || [];
  const expenseBreakdown = expData?.map((b, i) => ({ name: b.category, value: b._sum.amount, fill: `hsl(var(--chart-${(i % 5) + 1}))` })) || [];

  const fuelVsMaint = analytics?.fuelVsMaint || [];
  const monthlyTrips = analytics?.monthlyTrips || [];
  const driverPerf = analytics?.driverPerf || [];
  const completion = analytics?.completion || [];
  const profit = analytics?.profit || [];

  const utilization = kpis?.fleet?.utilization || 0;
  const util = [{ name: "Active", value: utilization, fill: "var(--color-chart-2)" }];

  return (
    <PageContainer>
      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard className="lg:col-span-2" title="Revenue growth" description="Monthly revenue and cost, in ₹" contentClassName="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueOverview}>
              <defs>
                <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.4} /><stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis tickFormatter={(v) => "₹" + (v / 10000000).toFixed(1) + "Cr"} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} formatter={(v: number) => "₹" + v.toLocaleString()} />
              <Area type="monotone" dataKey="revenue" stroke="var(--color-chart-1)" strokeWidth={2.5} fill="url(#ar)" />
              <Line type="monotone" dataKey="cost" stroke="var(--color-chart-3)" strokeWidth={2.5} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Fleet utilization" description="Current period" contentClassName="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart data={util} innerRadius="60%" outerRadius="100%" startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar dataKey="value" cornerRadius={10} background={{ fill: "var(--color-secondary)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} formatter={(v: number) => `${v}%`} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="pointer-events-none -mt-40 text-center">
            <div className="text-3xl font-semibold tracking-tight">{utilization}%</div>
            <div className="text-xs text-muted-foreground">Fleet active right now</div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Fuel vs maintenance cost" description="% of monthly opex" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={fuelVsMaint} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
              <Bar dataKey="fuel" name="Fuel" stackId="a" fill="var(--color-chart-1)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="maint" name="Maintenance" stackId="a" fill="var(--color-chart-3)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Vehicle usage" description="Trips per month" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyTrips} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="trips" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Driver performance" description="Safety scores" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={driverPerf} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
              <XAxis type="number" domain={[80, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} width={70} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="score" fill="var(--color-chart-2)" radius={[0, 6, 6, 0]}>
                {driverPerf.map((_, i) => <Cell key={i} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Trip completion rate" description="Weekly, %" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={completion}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="w" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis domain={[85, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} formatter={(v: number) => `${v}%`} />
              <Line type="monotone" dataKey="rate" stroke="var(--color-chart-1)" strokeWidth={3} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Monthly profit" description="₹, in Cr" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={profit}>
              <defs><linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-chart-2)" stopOpacity={0.4} /><stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <YAxis tickFormatter={(v) => "₹" + v + "Cr"} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} formatter={(v: number) => "₹" + v + " Cr"} />
              <Area type="monotone" dataKey="p" stroke="var(--color-chart-2)" strokeWidth={2.5} fill="url(#pf)" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Expense breakdown" description="Category share" contentClassName="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={expenseBreakdown} innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value" nameKey="name">
                {expenseBreakdown.map((e: any, i: number) => (<Cell key={i} fill={e.fill} />))}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 10, fontSize: 12 }} formatter={(v: number) => `₹${v.toLocaleString()}`} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </PageContainer>
  );
}