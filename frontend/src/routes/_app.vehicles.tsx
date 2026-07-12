import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, MoreHorizontal, Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { DataToolbar } from "@/components/app/data-toolbar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { vehicles } from "@/lib/mock-data";
import { toast } from "sonner";
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";
export const Route = createFileRoute("/_app/vehicles")({ component: VehiclesPage });

function VehiclesPage() {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const filtered = useMemo(
    () =>
      vehicles.filter((v) =>
        `${v.vehicleNumber} ${v.name} ${v.model} ${v.registration}`.toLowerCase().includes(q.toLowerCase()),
      ),
    [q],
  );
  const allChecked = selected.length === filtered.length && filtered.length > 0;

  return (
    <ProtectedRoute permissions={["view:vehicles"]}>
    <PageContainer>
      <SectionCard
        title={<>All vehicles <span className="ml-2 text-xs font-normal text-muted-foreground">({filtered.length})</span></>}
        description="Manage your entire fleet in one place"
        actions={
          <PermissionGuard permission="create:vehicles">
            <AddVehicleDialog />
          </PermissionGuard>
        }
      >
        <div className="mb-4">
          <DataToolbar
            placeholder="Search by number, model or name…"
            onSearch={setQ}
            right={selected.length > 0 && (
              <PermissionGuard permission="delete:vehicles">
                <Button variant="destructive" size="sm" className="h-9" onClick={() => { toast.success(`Deleted ${selected.length} vehicles`); setSelected([]); }}>
                  <Trash2 className="mr-1.5 h-4 w-4" /> Delete ({selected.length})
                </Button>
              </PermissionGuard>
            )}
          />
        </div>
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/40 hover:bg-secondary/40">
                <TableHead className="w-10">
                  <Checkbox
                    checked={allChecked}
                    onCheckedChange={(v) => setSelected(v ? filtered.map((f) => f.id) : [])}
                  />
                </TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Registration</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Odometer</TableHead>
                <TableHead className="w-14 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((v) => (
                <TableRow key={v.id} className="hover:bg-secondary/30">
                  <TableCell><Checkbox checked={selected.includes(v.id)} onCheckedChange={(c) => setSelected(c ? [...selected, v.id] : selected.filter((s) => s !== v.id))} /></TableCell>
                  <TableCell>
                    <Link to="/vehicles/$id" params={{ id: v.id }} className="group flex items-center gap-3">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary font-semibold text-xs">
                        {v.vehicleNumber.slice(-3)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-medium group-hover:text-primary">{v.name}</div>
                        <div className="truncate text-[11px] text-muted-foreground">{v.vehicleNumber} · {v.model}</div>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{v.registration}</TableCell>
                  <TableCell><span className="rounded-md bg-secondary px-2 py-0.5 text-xs">{v.type}</span></TableCell>
                  <TableCell className="text-sm">{v.capacity}</TableCell>
                  <TableCell><StatusBadge status={v.status} /></TableCell>
                  <TableCell className="text-right font-mono text-xs">{v.odometer.toLocaleString()} km</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild><Link to="/vehicles/$id" params={{ id: v.id }}><Eye className="mr-2 h-3.5 w-3.5" />View details</Link></DropdownMenuItem>
                        <PermissionGuard permission="edit:vehicles">
                          <DropdownMenuItem><Pencil className="mr-2 h-3.5 w-3.5" />Edit</DropdownMenuItem>
                        </PermissionGuard>
                        <PermissionGuard permission="delete:vehicles">
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-3.5 w-3.5" />Delete</DropdownMenuItem>
                        </PermissionGuard>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <div>Showing 1–{filtered.length} of {filtered.length}</div>
          <div className="flex items-center gap-1">
            <Button size="icon" variant="outline" className="h-8 w-8"><ChevronLeft className="h-3.5 w-3.5" /></Button>
            <Button size="sm" className="h-8 w-8">1</Button>
            <Button size="sm" variant="outline" className="h-8 w-8">2</Button>
            <Button size="sm" variant="outline" className="h-8 w-8">3</Button>
            <Button size="icon" variant="outline" className="h-8 w-8"><ChevronRight className="h-3.5 w-3.5" /></Button>
          </div>
        </div>
      </SectionCard>
    </PageContainer>
    </ProtectedRoute>
  );
}

function AddVehicleDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
          <Plus className="mr-1.5 h-4 w-4" /> Add Vehicle
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add a new vehicle</DialogTitle>
          <DialogDescription>Register a new asset in your fleet.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Vehicle number</Label><Input placeholder="TX-8850" /></div>
            <div className="space-y-1.5"><Label>Registration</Label><Input placeholder="MH12 AB 8850" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Name</Label><Input placeholder="Titan Hauler 04" /></div>
            <div className="space-y-1.5"><Label>Model</Label><Input placeholder="Volvo FH16" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Type</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="truck">Truck</SelectItem>
                  <SelectItem value="van">Van</SelectItem>
                  <SelectItem value="trailer">Trailer</SelectItem>
                  <SelectItem value="container">Container</SelectItem>
                  <SelectItem value="reefer">Reefer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5"><Label>Capacity</Label><Input placeholder="18 tons" /></div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button onClick={() => toast.success("Vehicle added to fleet")}>Save vehicle</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}