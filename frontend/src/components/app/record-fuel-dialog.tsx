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

export function RecordFuelDialog({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: vData } = useQuery({ queryKey: ["vehicles"], queryFn: () => api.get<any>("/vehicles?limit=100") });
  const vehicles = Array.isArray(vData) ? vData : [];

  const [vehicleId, setVehicleId] = useState("");
  const [liters, setLiters] = useState("");
  const [pricePerLiter, setPricePerLiter] = useState("");
  const [station, setStation] = useState("");
  const [odometer, setOdometer] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const mutation = useMutation({
    mutationFn: (data: any) => api.post("/fuel", data),
    onSuccess: () => {
      toast.success("Fuel log recorded");
      queryClient.invalidateQueries({ queryKey: ["fuel"] });
      queryClient.invalidateQueries({ queryKey: ["kpis"] });
      setOpen(false);
      
      setVehicleId("");
      setLiters("");
      setPricePerLiter("");
      setStation("");
      setOdometer("");
      setDate("");
      setNotes("");
    },
    onError: (err: any) => toast.error(err.response?.data?.message || "Failed to record fuel log"),
  });

  const handleSubmit = () => {
    if (!vehicleId || !liters || !pricePerLiter) {
      toast.error("Please fill vehicle, liters, and price");
      return;
    }

    mutation.mutate({
      vehicleId,
      liters: Number(liters),
      pricePerLiter: Number(pricePerLiter),
      ...(station && { station }),
      ...(odometer && { odometer: Number(odometer) }),
      ...(date && { date: new Date(date).toISOString() }),
      notes
    });
  };

  return (
    <PermissionGuard permission="create:fuel">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {children || (
            <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
              <Plus className="mr-1.5 h-4 w-4" /> Record Fuel
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Record Fuel Log</DialogTitle>
            <DialogDescription>Log fuel consumption for a vehicle.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-1.5">
              <Label>Vehicle *</Label>
              <Select value={vehicleId} onValueChange={setVehicleId}>
                <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                <SelectContent>
                  {vehicles.map((v: any) => (
                    <SelectItem key={v.id} value={v.id}>{v.vehicleNo} · {v.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Liters *</Label>
                <Input type="number" placeholder="45" value={liters} onChange={e => setLiters(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Price per liter (₹) *</Label>
                <Input type="number" placeholder="95.5" value={pricePerLiter} onChange={e => setPricePerLiter(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Odometer</Label>
                <Input type="number" placeholder="12500" value={odometer} onChange={e => setOdometer(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Date</Label>
                <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Fuel Station</Label>
              <Input placeholder="Indian Oil, Highway 4" value={station} onChange={e => setStation(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Notes</Label>
              <Textarea rows={2} placeholder="Optional notes…" value={notes} onChange={e => setNotes(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Save Log"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PermissionGuard>
  );
}
