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
import { PermissionGuard } from "@/components/app/guards";

export function AddDriverDialog({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [licenseNo, setLicenseNo] = useState("");
  const [licenseCategory, setLicenseCategory] = useState("");
  const [licenseExpiry, setLicenseExpiry] = useState("");
  const [experience, setExperience] = useState("");

  const mutation = useMutation({
    mutationFn: (data: any) => api.post("/drivers", data),
    onSuccess: () => {
      toast.success("Driver added successfully");
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
      setOpen(false);
      
      setName("");
      setPhone("");
      setEmail("");
      setLicenseNo("");
      setLicenseCategory("");
      setLicenseExpiry("");
      setExperience("");
    },
    onError: (err: any) => {
      toast.error(err.message || "Failed to add driver");
    }
  });

  const handleSubmit = () => {
    if (!name || !phone || !licenseNo || !licenseCategory || !licenseExpiry) {
      toast.error("Please fill all required fields");
      return;
    }

    mutation.mutate({
      name,
      phone,
      ...(email && { email }),
      licenseNo,
      licenseCategory,
      licenseExpiry: new Date(licenseExpiry).toISOString(),
      ...(experience && { experience: Number(experience) }),
    });
  };

  return (
    <PermissionGuard permission="create:drivers">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {children || (
            <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
              <Plus className="mr-1.5 h-4 w-4" /> Add Driver
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add new driver</DialogTitle>
            <DialogDescription>Register a new driver to the fleet.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-1.5">
              <Label>Full Name *</Label>
              <Input placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Phone *</Label>
                <Input placeholder="+1 234 567 8900" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input placeholder="john@example.com" type="email" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>License Number *</Label>
                <Input placeholder="DL-123456789" value={licenseNo} onChange={e => setLicenseNo(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Category *</Label>
                <Input placeholder="HMV" value={licenseCategory} onChange={e => setLicenseCategory(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>License Expiry *</Label>
                <Input type="date" value={licenseExpiry} onChange={e => setLicenseExpiry(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Experience (years)</Label>
                <Input type="number" placeholder="5" value={experience} onChange={e => setExperience(e.target.value)} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Add Driver"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PermissionGuard>
  );
}
