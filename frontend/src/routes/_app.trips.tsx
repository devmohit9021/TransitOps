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
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { CreateTripDialog } from "@/components/app/create-trip-dialog";
import { TripActionsMenu } from "@/components/app/trip-actions-menu";

export const Route = createFileRoute("/_app/trips")({ component: TripsPage });

const columns: { key: string; label: string }[] = [
  { key: "DRAFT", label: "Draft" },
  { key: "DISPATCHED", label: "Dispatched" },
  { key: "IN_PROGRESS", label: "In Progress" },
  { key: "COMPLETED", label: "Completed" },
  { key: "CANCELLED", label: "Cancelled" },
];

function TripsPage() {
  const [q, setQ] = useState("");
  const { data, isLoading } = useQuery({ queryKey: ["trips"], queryFn: () => api.get<any>("/trips?limit=100") });
  const trips = Array.isArray(data) ? data : [];
  
  const filtered = useMemo(() => trips.filter((t: any) => `${t.tripNumber} ${t.driver?.name} ${t.source} ${t.destination} ${t.vehicle?.vehicleNo}`.toLowerCase().includes(q.toLowerCase())), [q, trips]);

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading trips...</div>;
  return (
    <ProtectedRoute permissions={["view:trips"]}>
    <PageContainer>
      <SectionCard
        title={<>Trips <span className="ml-2 text-xs font-normal text-muted-foreground">({filtered.length})</span></>}
        description="Dispatch, track and reconcile shipments"
        actions={
          <PermissionGuard permission="create:trips">
            <CreateTripDialog />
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
                const items = filtered.filter((t: any) => t.status === c.key);
                return (
                  <div key={c.key} className="flex flex-col rounded-xl border bg-secondary/30">
                    <div className="flex items-center justify-between px-3 py-2.5">
                      <div className="flex items-center gap-2 text-sm font-semibold"><StatusBadge status={c.key} /></div>
                      <span className="rounded-full bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">{items.length}</span>
                    </div>
                    <div className="flex flex-col gap-2 p-2">
                      {items.map((t: any, i: number) => (
                        <motion.div
                          key={t.id}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: i * 0.04 }}
                          className="cursor-pointer rounded-lg border bg-card p-3 shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5"
                        >
                          <div className="flex items-center justify-between">
                            <div className="font-mono text-[11px] text-muted-foreground">{t.tripNumber}</div>
                            <TripActionsMenu trip={t} />
                          </div>
                          <div className="mt-2 flex items-center gap-1.5 text-sm">
                            <MapPin className="h-3.5 w-3.5 text-primary" />
                            <span className="font-medium">{t.source.split(",")[0]}</span>
                            <span className="text-muted-foreground">→</span>
                            <span className="font-medium">{t.destination.split(",")[0]}</span>
                          </div>
                          <div className="mt-2 grid grid-cols-2 gap-1 text-[11px] text-muted-foreground">
                            <div className="flex items-center gap-1"><Weight className="h-3 w-3" />{t.cargoWeight}t</div>
                            <div className="flex items-center gap-1"><RouteIcon className="h-3 w-3" />{t.actualDistance || t.plannedDistance}km</div>
                            <div className="col-span-2 flex items-center gap-1 text-[color:var(--success)]"><IndianRupee className="h-3 w-3" />{((t.actualRevenue || t.estimatedRevenue || 0) / 1000).toFixed(1)}k</div>
                          </div>
                          <div className="mt-2 flex items-center gap-1.5 border-t pt-2 text-[11px]">
                            <div className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-[9px] font-semibold text-primary">
                              {t.driver?.name?.split(" ").map((w: string) => w[0]).slice(0, 2).join("") || "U"}
                            </div>
                            <span className="truncate">{t.driver?.name}</span>
                            <span className="ml-auto font-mono text-muted-foreground">{t.vehicle?.vehicleNo}</span>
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
                  <TableHead>Trip</TableHead><TableHead>Driver</TableHead><TableHead>Vehicle</TableHead><TableHead>Route</TableHead><TableHead>Cargo</TableHead><TableHead>Distance</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Revenue</TableHead><TableHead className="w-14 text-right">Actions</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {filtered.map((t: any) => (
                    <TableRow key={t.id} className="hover:bg-secondary/30">
                      <TableCell className="font-mono text-xs">{t.tripNumber}</TableCell>
                      <TableCell className="text-sm">{t.driver?.name}</TableCell>
                      <TableCell className="font-mono text-xs">{t.vehicle?.vehicleNo}</TableCell>
                      <TableCell className="text-sm">{t.source} → {t.destination}</TableCell>
                      <TableCell className="text-sm">{t.cargoWeight} t</TableCell>
                      <TableCell className="text-sm">{t.actualDistance || t.plannedDistance} km</TableCell>
                      <TableCell><StatusBadge status={t.status} /></TableCell>
                      <TableCell className="text-right font-mono text-xs">₹{(t.actualRevenue || t.estimatedRevenue || 0).toLocaleString()}</TableCell>
                      <TableCell className="text-right">
                        <TripActionsMenu trip={t} />
                      </TableCell>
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