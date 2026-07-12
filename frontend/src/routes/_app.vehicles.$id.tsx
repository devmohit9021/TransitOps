import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Truck, Calendar, Gauge, Fuel, Wrench, Receipt, MapPinned, FileText, User } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api-client";

export const Route = createFileRoute("/_app/vehicles/$id")({
  loader: async ({ params }) => {
    try {
      const res = await api.get<any>(`/vehicles/${params.id}`);
      return { vehicle: res };
    } catch (e) {
      throw notFound();
    }
  },
  component: VehicleDetail,
  notFoundComponent: () => (
    <PageContainer>
      <div className="rounded-xl border p-10 text-center text-sm text-muted-foreground">
        Vehicle not found. <Link to="/vehicles" className="text-primary hover:underline">Back to vehicles</Link>
      </div>
    </PageContainer>
  ),
});

function VehicleDetail() {
  const { vehicle: v } = Route.useLoaderData();
  const vMaint = v.maintenance || [];
  const vTrips = v.trips || [];
  const vFuel = [] as any[]; // Not included in findById
  const vExp = [] as any[]; // Not included in findById

  return (
    <PageContainer>
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm" className="h-8"><Link to="/vehicles"><ArrowLeft className="mr-1 h-3.5 w-3.5" />All vehicles</Link></Button>
      </div>

      {/* Profile header */}
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <SectionCard title="Vehicle" contentClassName="p-0">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[image:var(--gradient-subtle)] p-6">
            <div className="grid h-full w-full place-items-center rounded-lg bg-primary/5 ring-1 ring-primary/10">
              <Truck className="h-16 w-16 text-primary/70" strokeWidth={1.5} />
            </div>
          </div>
          <div className="space-y-1 p-4 text-center">
            <div className="text-lg font-semibold tracking-tight">{v.name}</div>
            <div className="text-xs text-muted-foreground">{v.vehicleNumber}</div>
            <div className="pt-2"><StatusBadge status={v.status} /></div>
          </div>
        </SectionCard>

        <SectionCard title="General information" actions={<Button size="sm" variant="outline" className="h-8">Edit</Button>}>
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Registration", v.registrationNo],
              ["Model", v.model],
              ["Type", v.type],
              ["Capacity", `${v.maxCapacity} kg`],
              ["Odometer", `${v.currentOdometer?.toLocaleString()} km`],
              ["Purchase Date", v.purchaseDate ? new Date(v.purchaseDate).toLocaleDateString() : "—"],
              ["Assigned driver", "—"],
              ["Insurance", v.insuranceExpiry ? `Valid till ${new Date(v.insuranceExpiry).toLocaleDateString()}` : "—"],
            ].map(([k, val]) => (
              <div key={k}>
                <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{k}</dt>
                <dd className="mt-0.5 text-sm font-medium">{val}</dd>
              </div>
            ))}
          </dl>
        </SectionCard>
      </div>

      {/* Quick stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: MapPinned, label: "Trips completed", value: v._count?.trips || 0 },
          { icon: Gauge, label: "Lifetime distance", value: `${((v.currentOdometer || 0) / 1000).toFixed(1)}k km` },
          { icon: Fuel, label: "Fuel logs", value: v._count?.fuelLogs || 0 },
          { icon: Wrench, label: "Service events", value: v._count?.expenses || 0 },
        ].map((s, i) => (
          <div key={i} className="rounded-xl border bg-card p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide text-muted-foreground">
              <s.icon className="h-3.5 w-3.5" /> {s.label}
            </div>
            <div className="mt-2 text-xl font-semibold tracking-tight">{s.value}</div>
          </div>
        ))}
      </div>

      <SectionCard title="Activity" description="History across every module">
        <Tabs defaultValue="trips">
          <TabsList>
            <TabsTrigger value="trips"><MapPinned className="mr-1.5 h-3.5 w-3.5" />Trips</TabsTrigger>
            <TabsTrigger value="maint"><Wrench className="mr-1.5 h-3.5 w-3.5" />Maintenance</TabsTrigger>
            <TabsTrigger value="fuel"><Fuel className="mr-1.5 h-3.5 w-3.5" />Fuel</TabsTrigger>
            <TabsTrigger value="exp"><Receipt className="mr-1.5 h-3.5 w-3.5" />Expenses</TabsTrigger>
            <TabsTrigger value="docs"><FileText className="mr-1.5 h-3.5 w-3.5" />Documents</TabsTrigger>
            <TabsTrigger value="tl"><Calendar className="mr-1.5 h-3.5 w-3.5" />Timeline</TabsTrigger>
          </TabsList>
          <TabsContent value="trips" className="mt-4">
            <MiniTable
              cols={["Trip", "Route", "Driver", "Status", "Revenue"]}
              rows={vTrips.map((t: any) => [
                <span className="font-mono text-xs">{t.tripNumber}</span>,
                <span>{t.source} → {t.destination}</span>,
                <span className="text-sm">{t.driver?.name || "—"}</span>,
                <StatusBadge status={t.status} />,
                <span className="font-mono text-xs">₹{(t.actualRevenue || t.estimatedRevenue || 0).toLocaleString()}</span>,
              ])}
            />
          </TabsContent>
          <TabsContent value="maint" className="mt-4">
            <MiniTable cols={["Type", "Workshop", "Cost", "Status", "Dates"]} rows={vMaint.map((m: any) => [
              m.serviceType, m.workshop || 'Workshop', `₹${(m.cost || 0).toLocaleString()}`, <StatusBadge status={m.status} />, `${new Date(m.startDate).toLocaleDateString()} → ${new Date(m.endDate).toLocaleDateString()}`,
            ])} />
          </TabsContent>
          <TabsContent value="fuel" className="mt-4">
            <MiniTable cols={["Date", "Quantity", "Cost", "Mileage"]} rows={vFuel.map((f) => [
              f.date, `${f.quantity} L`, `₹${f.cost.toLocaleString()}`, `${f.mileage} km/L`,
            ])} />
          </TabsContent>
          <TabsContent value="exp" className="mt-4">
            <MiniTable cols={["Date", "Type", "Vendor", "Amount", "Status"]} rows={vExp.map((e) => [
              e.date, e.type, e.vendor, `₹${e.amount.toLocaleString()}`, <StatusBadge status={e.status} />,
            ])} />
          </TabsContent>
          <TabsContent value="docs" className="mt-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {["Registration Certificate", "Insurance Policy", "Fitness Certificate", "Pollution Cert.", "Permit", "Purchase Invoice"].map((d) => (
                <div key={d} className="flex items-center gap-3 rounded-lg border bg-secondary/30 p-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><FileText className="h-4 w-4" /></div>
                  <div className="min-w-0"><div className="truncate text-sm font-medium">{d}</div><div className="text-[11px] text-muted-foreground">PDF · 240 KB</div></div>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="tl" className="mt-4">
            <Timeline />
          </TabsContent>
        </Tabs>
      </SectionCard>
    </PageContainer>
  );
}

function MiniTable({ cols, rows }: { cols: string[]; rows: React.ReactNode[][] }) {
  if (rows.length === 0) return <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">No records yet</div>;
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader><TableRow className="bg-secondary/40 hover:bg-secondary/40">{cols.map((c) => (<TableHead key={c}>{c}</TableHead>))}</TableRow></TableHeader>
        <TableBody>{rows.map((r, i) => (<TableRow key={i}>{r.map((cell, j) => (<TableCell key={j}>{cell}</TableCell>))}</TableRow>))}</TableBody>
      </Table>
    </div>
  );
}

function Timeline() {
  const events = [
    { d: "Jul 11, 2026", t: "Trip started", desc: "TRP-2601-118 dispatched to Bengaluru", icon: MapPinned },
    { d: "Jul 06, 2026", t: "Fuel refill", desc: "210 L at IOCL Karnal — ₹20,244", icon: Fuel },
    { d: "Jun 22, 2026", t: "Service completed", desc: "Volvo Certified Pune — engine tune-up", icon: Wrench },
    { d: "May 14, 2026", t: "Driver assigned", desc: "Rajesh Kumar assigned as primary driver", icon: User },
    { d: "Feb 02, 2026", t: "Vehicle registered", desc: "Added to fleet with 12,450 km odometer", icon: Truck },
  ];
  return (
    <ol className="relative space-y-5 border-l pl-6">
      {events.map((e, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[31px] grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary ring-2 ring-background">
            <e.icon className="h-3 w-3" />
          </span>
          <div className="text-xs font-medium text-muted-foreground">{e.d}</div>
          <div className="text-sm font-medium">{e.t}</div>
          <div className="text-xs text-muted-foreground">{e.desc}</div>
        </li>
      ))}
    </ol>
  );
}