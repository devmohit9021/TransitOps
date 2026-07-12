import { useState } from "react";
import { Plus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PermissionGuard } from "@/components/app/guards";

export function AddVehicleDialog({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  // Form state
  const [vehicleNo, setVehicleNo] = useState("");
  const [registrationNo, setRegistrationNo] = useState("");
  const [name, setName] = useState("");
  const [model, setModel] = useState("");
  const [type, setType] = useState("TRUCK");
  const [maxCapacity, setMaxCapacity] = useState("");

  const mutation = useMutation({
    mutationFn: (data: any) => api.post("/vehicles", data),
    onSuccess: () => {
      toast.success("Vehicle added to fleet successfully");
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
      queryClient.invalidateQueries({ queryKey: ["kpis"] });
      setOpen(false);
      
      // Reset form
      setVehicleNo("");
      setRegistrationNo("");
      setName("");
      setModel("");
      setType("TRUCK");
      setMaxCapacity("");
    },
    onError: (err: any) => {
      toast.error(err.message || "Failed to add vehicle");
    }
  });

  const handleSubmit = () => {
    if (!vehicleNo || !registrationNo || !name || !model || !maxCapacity) {
      toast.error("Please fill all required fields");
      return;
    }

    mutation.mutate({
      vehicleNo,
      registrationNo,
      name,
      model,
      type,
      maxCapacity: Number(maxCapacity),
      currentOdometer: 0,
      acquisitionCost: 1, // backend requires positive number
      fuelType: "DIESEL"
    });
  };

  return (
    <PermissionGuard permission="create:vehicles">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {children || (
            <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
              <Plus className="mr-1.5 h-4 w-4" /> Add Vehicle
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add a new vehicle</DialogTitle>
            <DialogDescription>Register a new asset in your fleet.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Vehicle number</Label>
                <Input placeholder="TX-8850" value={vehicleNo} onChange={e => setVehicleNo(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Registration</Label>
                <Input placeholder="MH12 AB 8850" value={registrationNo} onChange={e => setRegistrationNo(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input placeholder="Titan Hauler 04" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Model</Label>
                <Input placeholder="Volvo FH16" value={model} onChange={e => setModel(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TRUCK">Truck</SelectItem>
                    <SelectItem value="VAN">Van</SelectItem>
                    <SelectItem value="MINI_TRUCK">Mini Truck</SelectItem>
                    <SelectItem value="HEAVY_VEHICLE">Heavy Vehicle</SelectItem>
                    <SelectItem value="TANKER">Tanker</SelectItem>
                    <SelectItem value="CONTAINER">Container</SelectItem>
                    <SelectItem value="PICKUP">Pickup</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Capacity (kg)</Label>
                <Input placeholder="18000" type="number" value={maxCapacity} onChange={e => setMaxCapacity(e.target.value)} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Save vehicle"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PermissionGuard>
  );
}
