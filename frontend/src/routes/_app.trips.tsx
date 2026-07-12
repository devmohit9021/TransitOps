import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, MoreHorizontal, LayoutGrid, List, MapPin, Weight, Route as RouteIcon, IndianRupee } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { DataToolbar } from "@/components/app/data-toolbar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { motion } from "motion/react";
import { trips, type TripStatus } from "@/lib/mock-data";
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";

export const Route = createFileRoute("/_app/trips")({ component: TripsPage });

const columns: { key: TripStatus; label: string }[] = [
  { key: "draft", label: "Draft" },
  { key: "dispatched", label: "Dispatched" },
  { key: "in-progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

function TripsPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => trips.filter((t) => `${t.tripNumber} ${t.driverName} ${t.source} ${t.destination} ${t.vehicleNumber}`.toLowerCase().includes(q.toLowerCase())), [q]);
  return (
    <ProtectedRoute permissions={["view:trips"]}>
    <PageContainer>
      <SectionCard
        title={<>Trips <span className="ml-2 text-xs font-normal text-muted-foreground">({filtered.length})</span></>}
        description="Dispatch, track and reconcile shipments"
        actions={
          <PermissionGuard permission="create:trips">
            <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]"><Plus className="mr-1.5 h-4 w-4" />Create Trip</Button>
          </PermissionGuard>
        }
      >
        <Tabs defaultValue="kanban">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <TabsList>
              <TabsTrigger value="kanban"><LayoutGrid className="mr-1.5 h-3.5 w-3.5" />Board</TabsTrigger>
              <TabsTrigger value="table"><List className="mr-1.5 h-3.5 w-3.5" />Table</TabsTrigger>
            </TabsList>
            <div className="flex-1 min-w-0 max-w-md"><DataToolbar placeholder="Search trips…" onSearch={setQ} /></div>
          </div>
          <TabsContent value="kanban" className="mt-0">
            <div className="grid gap-3 lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
              {columns.map((c) => {
                const items = filtered.filter((t) => t.status === c.key);
                return (
                  <div key={c.key} className="flex flex-col rounded-xl border bg-secondary/30">
                    <div className="flex items-center justify-between px-3 py-2.5">
                      <div className="flex items-center gap-2 text-sm font-semibold"><StatusBadge status={c.key} /></div>
                      <span className="rounded-full bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">{items.length}</span>
                    </div>
                    <div className="flex flex-col gap-2 p-2">
                      {items.map((t, i) => (
                        <motion.div
                          key={t.id}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: i * 0.04 }}
                          className="cursor-pointer rounded-lg border bg-card p-3 shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5"
                        >
                          <div className="flex items-center justify-between">
                            <div className="font-mono text-[11px] text-muted-foreground">{t.tripNumber}</div>
                            <MoreHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
                          </div>
                          <div className="mt-2 flex items-center gap-1.5 text-sm">
                            <MapPin className="h-3.5 w-3.5 text-primary" />
                            <span className="font-medium">{t.source.split(",")[0]}</span>
                            <span className="text-muted-foreground">→</span>
                            <span className="font-medium">{t.destination.split(",")[0]}</span>
                          </div>
                          <div className="mt-2 grid grid-cols-2 gap-1 text-[11px] text-muted-foreground">
                            <div className="flex items-center gap-1"><Weight className="h-3 w-3" />{t.cargoWeight}t</div>
                            <div className="flex items-center gap-1"><RouteIcon className="h-3 w-3" />{t.distance}km</div>
                            <div className="col-span-2 flex items-center gap-1 text-[color:var(--success)]"><IndianRupee className="h-3 w-3" />{(t.revenue / 1000).toFixed(1)}k</div>
                          </div>
                          <div className="mt-2 flex items-center gap-1.5 border-t pt-2 text-[11px]">
                            <div className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-[9px] font-semibold text-primary">
                              {t.driverName.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                            </div>
                            <span className="truncate">{t.driverName}</span>
                            <span className="ml-auto font-mono text-muted-foreground">{t.vehicleNumber}</span>
                          </div>
                        </motion.div>
                      ))}
                      {items.length === 0 && (
                        <div className="rounded-lg border border-dashed p-6 text-center text-[11px] text-muted-foreground">No trips</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>
          <TabsContent value="table" className="mt-0">
            <div className="overflow-hidden rounded-lg border">
              <Table>
                <TableHeader><TableRow className="bg-secondary/40 hover:bg-secondary/40">
                  <TableHead>Trip</TableHead><TableHead>Driver</TableHead><TableHead>Vehicle</TableHead><TableHead>Route</TableHead><TableHead>Cargo</TableHead><TableHead>Distance</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Revenue</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {filtered.map((t) => (
                    <TableRow key={t.id} className="hover:bg-secondary/30">
                      <TableCell className="font-mono text-xs">{t.tripNumber}</TableCell>
                      <TableCell className="text-sm">{t.driverName}</TableCell>
                      <TableCell className="font-mono text-xs">{t.vehicleNumber}</TableCell>
                      <TableCell className="text-sm">{t.source} → {t.destination}</TableCell>
                      <TableCell className="text-sm">{t.cargoWeight} t</TableCell>
                      <TableCell className="text-sm">{t.distance} km</TableCell>
                      <TableCell><StatusBadge status={t.status} /></TableCell>
                      <TableCell className="text-right font-mono text-xs">₹{t.revenue.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </SectionCard>
    </PageContainer>
    </ProtectedRoute>
  );
}