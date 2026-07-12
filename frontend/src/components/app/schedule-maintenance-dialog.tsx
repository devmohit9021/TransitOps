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

export function ScheduleMaintenanceDialog({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  // Fetch vehicles for the dropdown
  const { data: vData } = useQuery({ queryKey: ["vehicles"], queryFn: () => api.get<any>("/vehicles?limit=100") });
  const vehicles = Array.isArray(vData) ? vData : [];

  // Form state
  const [vehicleId, setVehicleId] = useState("");
  const [type, setType] = useState("");
  const [workshop, setWorkshop] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [cost, setCost] = useState("");
  const [notes, setNotes] = useState("");

  const mutation = useMutation({
    mutationFn: (data: any) => api.post("/maintenance", data),
    onSuccess: () => {
      toast.success("Maintenance scheduled successfully");
      queryClient.invalidateQueries({ queryKey: ["maintenance"] });
      queryClient.invalidateQueries({ queryKey: ["kpis"] });
      setOpen(false);
      
      // Reset form
      setVehicleId("");
      setType("");
      setWorkshop("");
      setStartDate("");
      setEndDate("");
      setCost("");
      setNotes("");
    },
    onError: (err: any) => {
      toast.error(err.message || "Failed to schedule maintenance");
    }
  });

  const handleSubmit = () => {
    if (!vehicleId || !type || !startDate) {
      toast.error("Please fill vehicle, type, and start date");
      return;
    }

    mutation.mutate({
      vehicleId,
      type,
      workshop,
      startDate: new Date(startDate).toISOString(),
      ...(endDate && { endDate: new Date(endDate).toISOString() }),
      ...(cost && { cost: Number(cost) }),
      notes
    });
  };

  return (
    <PermissionGuard permission="schedule:maintenance">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {children || (
            <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
              <Plus className="mr-1.5 h-4 w-4" /> Schedule Maintenance
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Schedule maintenance</DialogTitle>
            <DialogDescription>Book a vehicle for service or repair.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Vehicle</Label>
                <Select value={vehicleId} onValueChange={setVehicleId}>
                  <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                  <SelectContent>
                    {vehicles.map((v: any) => (
                      <SelectItem key={v.id} value={v.id}>{v.vehicleNo} · {v.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Input placeholder="Brake service" value={type} onChange={e => setType(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Workshop</Label>
              <Input placeholder="Volvo Certified Pune" value={workshop} onChange={e => setWorkshop(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Start date</Label>
                <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>End date</Label>
                <Input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Estimated cost (₹)</Label>
              <Input type="number" placeholder="34500" value={cost} onChange={e => setCost(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Notes</Label>
              <Textarea rows={3} placeholder="Additional details for the workshop…" value={notes} onChange={e => setNotes(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PermissionGuard>
  );
}
