import { createFileRoute } from "@tanstack/react-router";
import { Camera, Mail, Phone, MapPin, KeyRound } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/app/status-badge";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/_app/profile")({ component: ProfilePage });

function ProfilePage() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "Aarav";
  const lastName = user?.name?.split(" ").slice(1).join(" ") || "Kapoor";
  const initials = firstName[0] + (lastName[0] || "");
  const roleDisplay = user?.role?.replace("_", " ") || "Ops Manager";
  return (
    <PageContainer>
      <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
        <SectionCard title="Profile picture" description="Update how you appear">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <Avatar className="h-28 w-28 ring-4 ring-primary/10">
                <AvatarFallback className="bg-[image:var(--gradient-primary)] text-3xl font-semibold text-primary-foreground uppercase">{initials}</AvatarFallback>
              </Avatar>
              <button className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-elegant)] transition hover:opacity-90">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 text-lg font-semibold tracking-tight capitalize">{roleDisplay.toLowerCase()}</div>
            <div className="text-xs text-muted-foreground">TransitOps · {user?.name}</div>
            <div className="mt-3"><StatusBadge status="active" /></div>
            <div className="mt-6 grid w-full grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border bg-secondary/30 p-2.5"><div className="text-[10px] uppercase tracking-wide text-muted-foreground">Since</div><div className="mt-0.5 font-semibold">Feb 2024</div></div>
              <div className="rounded-lg border bg-secondary/30 p-2.5"><div className="text-[10px] uppercase tracking-wide text-muted-foreground">Trips</div><div className="mt-0.5 font-semibold">1,248</div></div>
              <div className="rounded-lg border bg-secondary/30 p-2.5"><div className="text-[10px] uppercase tracking-wide text-muted-foreground">Fleet</div><div className="mt-0.5 font-semibold">52</div></div>
            </div>
          </div>
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title="Personal information" description="Your name and contact details">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5"><Label>First name</Label><Input defaultValue={firstName} /></div>
              <div className="space-y-1.5"><Label>Last name</Label><Input defaultValue={lastName} /></div>
              <div className="space-y-1.5 md:col-span-2"><Label>Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input className="pl-9" defaultValue={user?.email || "aarav.kapoor@blueroute.co"} />
                </div>
              </div>
              <div className="space-y-1.5"><Label>Phone</Label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input className="pl-9" defaultValue="+91 98211 24567" />
                </div>
              </div>
              <div className="space-y-1.5"><Label>Location</Label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input className="pl-9" defaultValue="Mumbai, MH" />
                </div>
              </div>
              <div className="md:col-span-2 space-y-1.5"><Label>About</Label>
                <Textarea rows={3} defaultValue="15+ years in supply chain and long-haul logistics. Passionate about safety, telematics and margin engineering." />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2"><Button variant="outline">Cancel</Button><Button onClick={() => toast.success("Profile updated")}>Save changes</Button></div>
          </SectionCard>

          <SectionCard title="Password" description="Last changed 42 days ago" actions={<Button size="sm" variant="outline"><KeyRound className="mr-1.5 h-3.5 w-3.5" />Change password</Button>}>
            <div className="rounded-lg border bg-secondary/30 p-3 text-xs text-muted-foreground">
              For enhanced security, we recommend a strong password of at least 12 characters combining letters, numbers and symbols.
            </div>
          </SectionCard>
        </div>
      </div>
    </PageContainer>
  );
}