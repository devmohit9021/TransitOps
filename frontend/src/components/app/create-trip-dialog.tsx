import { useState } from "react";
import { Plus } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PermissionGuard } from "@/components/app/guards";

export function CreateTripDialog({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  // Fetch only AVAILABLE vehicles and drivers
  const { data: vData } = useQuery({ queryKey: ["vehicles", "available"], queryFn: () => api.get<any>("/vehicles?status=AVAILABLE&limit=100") });
  const { data: dData } = useQuery({ queryKey: ["drivers", "available"], queryFn: () => api.get<any>("/drivers?status=AVAILABLE&limit=100") });
  
  const vehicles = Array.isArray(vData) ? vData : [];
  const drivers = Array.isArray(dData) ? dData : [];

  // Form state
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [vehicleId, setVehicleId] = useState("");
  const [driverId, setDriverId] = useState("");
  const [cargoType, setCargoType] = useState("");
  const [cargoWeight, setCargoWeight] = useState("");
  const [plannedDistance, setPlannedDistance] = useState("");
  const [estimatedRevenue, setEstimatedRevenue] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [notes, setNotes] = useState("");

  const mutation = useMutation({
    mutationFn: (data: any) => api.post("/trips", data),
    onSuccess: () => {
      toast.success("Trip created successfully");
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
      queryClient.invalidateQueries({ queryKey: ["kpis"] });
      setOpen(false);
      
      // Reset form
      setSource("");
      setDestination("");
      setVehicleId("");
      setDriverId("");
      setCargoType("");
      setCargoWeight("");
      setPlannedDistance("");
      setEstimatedRevenue("");
      setScheduledAt("");
      setNotes("");
    },
    onError: (err: any) => {
      toast.error(err.message || "Failed to create trip");
    }
  });

  const handleSubmit = () => {
    if (!source || !destination || !vehicleId || !driverId || !cargoWeight || !plannedDistance) {
      toast.error("Please fill all required fields");
      return;
    }

    mutation.mutate({
      source,
      destination,
      vehicleId,
      driverId,
      ...(cargoType && { cargoType }),
      cargoWeight: Number(cargoWeight),
      plannedDistance: Number(plannedDistance),
      ...(estimatedRevenue && { estimatedRevenue: Number(estimatedRevenue) }),
      ...(scheduledAt && { scheduledAt: new Date(scheduledAt).toISOString() }),
      notes,
    });
  };

  return (
    <PermissionGuard permission="create:trips">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {children || (
            <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
              <Plus className="mr-1.5 h-4 w-4" /> Create Trip
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Create new trip</DialogTitle>
            <DialogDescription>Draft a new transportation request.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Source *</Label>
                <Input placeholder="Mumbai" value={source} onChange={e => setSource(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Destination *</Label>
                <Input placeholder="Delhi" value={destination} onChange={e => setDestination(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Vehicle *</Label>
                <Select value={vehicleId} onValueChange={setVehicleId}>
                  <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                  <SelectContent>
                    {vehicles.length === 0 && <SelectItem value="none" disabled>No vehicles available</SelectItem>}
                    {vehicles.map((v: any) => (
                      <SelectItem key={v.id} value={v.id}>{v.vehicleNo} · {v.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Driver *</Label>
                <Select value={driverId} onValueChange={setDriverId}>
                  <SelectTrigger><SelectValue placeholder="Select driver" /></SelectTrigger>
                  <SelectContent>
                    {drivers.length === 0 && <SelectItem value="none" disabled>No drivers available</SelectItem>}
                    {drivers.map((d: any) => (
                      <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Cargo Weight (kg) *</Label>
                <Input type="number" placeholder="1000" value={cargoWeight} onChange={e => setCargoWeight(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Cargo Type</Label>
                <Input placeholder="Electronics" value={cargoType} onChange={e => setCargoType(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label>Distance (km) *</Label>
                <Input type="number" placeholder="1400" value={plannedDistance} onChange={e => setPlannedDistance(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Est Revenue (₹)</Label>
                <Input type="number" placeholder="45000" value={estimatedRevenue} onChange={e => setEstimatedRevenue(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Schedule Date</Label>
                <Input type="date" value={scheduledAt} onChange={e => setScheduledAt(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Notes</Label>
              <Textarea rows={2} placeholder="Additional details…" value={notes} onChange={e => setNotes(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={mutation.isPending}>
              {mutation.isPending ? "Creating..." : "Create Trip"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PermissionGuard>
  );
}
