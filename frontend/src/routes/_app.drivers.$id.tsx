import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Phone, Mail, Award, IdCard, Route as RouteIcon, FileText, Star } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api-client";

export const Route = createFileRoute("/_app/drivers/$id")({
  loader: async ({ params }) => {
    try {
      const res = await api.get<any>(`/drivers/${params.id}`);
      return { driver: res };
    } catch (e) {
      throw notFound();
    }
  },
  component: DriverDetail,
  notFoundComponent: () => (
    <PageContainer>
      <div className="rounded-xl border p-10 text-center text-sm text-muted-foreground">
        Driver not found. <Link to="/drivers" className="text-primary hover:underline">Back</Link>
      </div>
    </PageContainer>
  ),
});

function DriverDetail() {
  const { driver: d } = Route.useLoaderData();
  const myTrips = d.trips || [];
  return (
    <PageContainer>
      <div><Button asChild variant="ghost" size="sm" className="h-8"><Link to="/drivers"><ArrowLeft className="mr-1 h-3.5 w-3.5" />All drivers</Link></Button></div>
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <SectionCard title="Profile">
          <div className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 ring-4 ring-primary/10">
              <AvatarFallback className="bg-[image:var(--gradient-primary)] text-2xl font-semibold text-primary-foreground">
                {d.name.split(" ").map((w: string) => w[0]).slice(0, 2).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="mt-3 text-lg font-semibold tracking-tight">{d.name}</div>
            <div className="text-xs text-muted-foreground">Employee ID · EMP-{d.id.toUpperCase()}</div>
            <div className="mt-2"><StatusBadge status={d.status} /></div>
            <div className="mt-4 grid w-full grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border bg-secondary/30 p-2.5 text-left"><div className="text-[10px] uppercase tracking-wide text-muted-foreground">Trips</div><div className="mt-0.5 text-lg font-semibold">{d._count?.trips || 0}</div></div>
              <div className="rounded-lg border bg-secondary/30 p-2.5 text-left"><div className="text-[10px] uppercase tracking-wide text-muted-foreground">Experience</div><div className="mt-0.5 text-lg font-semibold">{d.experienceYears || 0}y</div></div>
            </div>
            <div className="mt-4 w-full space-y-3 text-left text-sm">
              <Row icon={Phone} v={d.phone} />
              <Row icon={Mail} v={d.email || "No email"} />
              <Row icon={IdCard} v={d.licenseNo} mono />
            </div>
          </div>
        </SectionCard>
        <div className="space-y-4">
          <SectionCard title="Performance" description="Rolling 90-day metrics">
            <div className="grid gap-4 sm:grid-cols-3">
              <Metric label="Safety score" value={d.safetyScore || 100} suffix="/100" tone="success" />
              <Metric label="On-time delivery" value={96} suffix="%" tone="primary" />
              <Metric label="Fuel efficiency" value={92} suffix="%" tone="primary" />
            </div>
            <div className="mt-6 space-y-4">
              {[
                ["Harsh braking events", 12, 30],
                ["Speed compliance", 94, 100],
                ["Documentation timeliness", 88, 100],
              ].map(([l, v, m]) => (
                <div key={l as string}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium">{l}</span>
                    <span className="text-muted-foreground">{v}/{m}</span>
                  </div>
                  <Progress value={((v as number) / (m as number)) * 100} className="h-1.5" />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Activity">
            <Tabs defaultValue="trips">
              <TabsList>
                <TabsTrigger value="trips"><RouteIcon className="mr-1.5 h-3.5 w-3.5" />Assigned trips</TabsTrigger>
                <TabsTrigger value="lic"><Award className="mr-1.5 h-3.5 w-3.5" />Licenses</TabsTrigger>
                <TabsTrigger value="doc"><FileText className="mr-1.5 h-3.5 w-3.5" />Documents</TabsTrigger>
              </TabsList>
              <TabsContent value="trips" className="mt-4">
                {myTrips.length === 0 ? (
                  <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">No trips assigned.</div>
                ) : (
                  <div className="overflow-hidden rounded-lg border">
                    <Table>
                      <TableHeader><TableRow className="bg-secondary/40 hover:bg-secondary/40">
                        <TableHead>Trip</TableHead><TableHead>Route</TableHead><TableHead>Distance</TableHead><TableHead>Status</TableHead><TableHead>Revenue</TableHead>
                      </TableRow></TableHeader>
                      <TableBody>
                        {myTrips.map((t: any) => (
                          <TableRow key={t.id}>
                            <TableCell className="font-mono text-xs">{t.tripNumber}</TableCell>
                            <TableCell className="text-sm">{t.source} → {t.destination}</TableCell>
                            <TableCell className="text-sm">{t.actualDistance || t.plannedDistance} km</TableCell>
                            <TableCell><StatusBadge status={t.status} /></TableCell>
                            <TableCell className="font-mono text-xs">₹{(t.actualRevenue || t.estimatedRevenue || 0).toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="lic" className="mt-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border p-4">
                    <div className="text-xs text-muted-foreground">Commercial License (HMV)</div>
                    <div className="mt-1 font-mono text-sm">{d.licenseNo}</div>
                    <div className="mt-2 text-xs">Expires <span className="font-medium">{new Date(d.licenseExpiry).toLocaleDateString()}</span></div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="text-xs text-muted-foreground">Hazardous goods endorsement</div>
                    <div className="mt-1 text-sm">Certified</div>
                    <div className="mt-2 text-xs">Renewed 2025-11-04</div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="doc" className="mt-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {["Aadhaar ID", "PAN Card", "Medical Fitness", "Training Certificate"].map((doc) => (
                    <div key={doc} className="flex items-center gap-3 rounded-lg border bg-secondary/30 p-3">
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><FileText className="h-4 w-4" /></div>
                      <div className="min-w-0"><div className="text-sm font-medium">{doc}</div><div className="text-[11px] text-muted-foreground">Verified</div></div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </SectionCard>
        </div>
      </div>
    </PageContainer>
  );
}

function Row({ icon: Icon, v, mono }: { icon: any; v: string; mono?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <span className={mono ? "font-mono text-xs" : "text-sm"}>{v}</span>
    </div>
  );
}

function Metric({ label, value, suffix, tone }: { label: string; value: number; suffix?: string; tone: "success" | "primary" }) {
  return (
    <div className="rounded-xl border bg-secondary/30 p-3">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-muted-foreground">
        <Star className="h-3 w-3" /> {label}
      </div>
      <div className="mt-2 flex items-baseline gap-1"><div className={`text-2xl font-semibold ${tone === "success" ? "text-[color:var(--success)]" : "text-primary"}`}>{value}</div><div className="text-xs text-muted-foreground">{suffix}</div></div>
      <Progress value={value} className="mt-2 h-1.5" />
    </div>
  );
}