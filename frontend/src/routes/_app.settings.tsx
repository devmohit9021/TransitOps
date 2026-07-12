import { createFileRoute } from "@tanstack/react-router";
import { Bell, CreditCard, Globe, Lock, Users, Building2 } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/settings")({ component: SettingsPage });

function SettingsPage() {
  return (
    <PageContainer>
      <Tabs defaultValue="org" className="space-y-4">
        <TabsList>
          <TabsTrigger value="org"><Building2 className="mr-1.5 h-3.5 w-3.5" />Organization</TabsTrigger>
          <TabsTrigger value="notif"><Bell className="mr-1.5 h-3.5 w-3.5" />Notifications</TabsTrigger>
          <TabsTrigger value="team"><Users className="mr-1.5 h-3.5 w-3.5" />Team</TabsTrigger>
          <TabsTrigger value="billing"><CreditCard className="mr-1.5 h-3.5 w-3.5" />Billing</TabsTrigger>
          <TabsTrigger value="sec"><Lock className="mr-1.5 h-3.5 w-3.5" />Security</TabsTrigger>
          <TabsTrigger value="local"><Globe className="mr-1.5 h-3.5 w-3.5" />Localization</TabsTrigger>
        </TabsList>

        <TabsContent value="org">
          <SectionCard title="Organization details" description="How your company appears on invoices and shipping documents">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5"><Label>Company name</Label><Input defaultValue="Blue Route Logistics Pvt Ltd" /></div>
              <div className="space-y-1.5"><Label>GSTIN</Label><Input defaultValue="27ABCDE1234F1Z5" /></div>
              <div className="space-y-1.5"><Label>Contact email</Label><Input defaultValue="ops@blueroute.co" /></div>
              <div className="space-y-1.5"><Label>Support phone</Label><Input defaultValue="+91 22 6614 8900" /></div>
              <div className="md:col-span-2 space-y-1.5"><Label>Head office address</Label><Input defaultValue="Bay 42, Bhandup Logistics Park, Mumbai — 400 078" /></div>
            </div>
            <div className="mt-6 flex justify-end gap-2"><Button variant="outline">Cancel</Button><Button onClick={() => toast.success("Organization updated")}>Save changes</Button></div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="notif">
          <SectionCard title="Notifications" description="Choose what you want to be alerted about">
            <div className="divide-y">
              {[
                ["Trip delays", "Alert when a live trip drifts more than 20 minutes off ETA", true],
                ["Maintenance due", "Reminders 7 and 3 days before scheduled service", true],
                ["License expiring", "Notify 60 and 30 days before driver license expiry", true],
                ["Fuel anomalies", "Flag refuels 15%+ outside expected consumption", true],
                ["Weekly digest", "Every Monday, 08:00 IST — KPIs, incidents and cash flow", false],
              ].map(([t, d, on], i) => (
                <div key={i} className="flex items-center justify-between gap-4 py-4">
                  <div><div className="text-sm font-medium">{t}</div><div className="text-xs text-muted-foreground">{d}</div></div>
                  <Switch defaultChecked={on as boolean} />
                </div>
              ))}
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="team">
          <SectionCard title="Workspace members" description="4 members · 2 admins" actions={<Button size="sm">Invite member</Button>}>
            <div className="divide-y">
              {[
                ["Ops Manager", "ops@blueroute.co", "Owner"],
                ["Priya Nair", "priya@blueroute.co", "Admin"],
                ["Karan Deshpande", "karan@blueroute.co", "Dispatcher"],
                ["Neha Kulkarni", "neha@blueroute.co", "Viewer"],
              ].map((m, i) => (
                <div key={i} className="flex items-center justify-between gap-4 py-3">
                  <div><div className="text-sm font-medium">{m[0]}</div><div className="text-xs text-muted-foreground">{m[1]}</div></div>
                  <span className="rounded-md bg-secondary px-2 py-0.5 text-xs">{m[2]}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="billing">
          <SectionCard title="Plan · TransitOps Enterprise" description="Renews on Sep 12, 2026" actions={<Button variant="outline" size="sm">Manage plan</Button>}>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border bg-secondary/30 p-3"><div className="text-xs text-muted-foreground">Vehicles licensed</div><div className="mt-1 text-lg font-semibold">100</div></div>
              <div className="rounded-lg border bg-secondary/30 p-3"><div className="text-xs text-muted-foreground">Seats included</div><div className="mt-1 text-lg font-semibold">25</div></div>
              <div className="rounded-lg border bg-secondary/30 p-3"><div className="text-xs text-muted-foreground">Annual value</div><div className="mt-1 text-lg font-semibold">₹18,00,000</div></div>
            </div>
            <Separator className="my-4" />
            <div className="text-xs text-muted-foreground">Next invoice: <span className="font-medium text-foreground">INV-2026-0091</span> · ₹1,50,000 · Aug 12, 2026</div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="sec">
          <SectionCard title="Security" description="Protect your workspace">
            <div className="space-y-4">
              <div className="flex items-center justify-between"><div><div className="text-sm font-medium">Two-factor authentication</div><div className="text-xs text-muted-foreground">Require TOTP for all admins</div></div><Switch defaultChecked /></div>
              <div className="flex items-center justify-between"><div><div className="text-sm font-medium">Enforce SSO</div><div className="text-xs text-muted-foreground">Single sign-on for @blueroute.co emails</div></div><Switch /></div>
              <div className="flex items-center justify-between"><div><div className="text-sm font-medium">Session timeout</div><div className="text-xs text-muted-foreground">Auto sign-out after inactivity</div></div>
                <Select defaultValue="30">
                  <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="15">15 min</SelectItem><SelectItem value="30">30 min</SelectItem><SelectItem value="60">1 hour</SelectItem><SelectItem value="240">4 hours</SelectItem></SelectContent>
                </Select>
              </div>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="local">
          <SectionCard title="Localization" description="Regional preferences">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-1.5"><Label>Language</Label>
                <Select defaultValue="en"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="hi">हिन्दी</SelectItem><SelectItem value="mr">मराठी</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Timezone</Label>
                <Select defaultValue="ist"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="ist">IST (UTC+5:30)</SelectItem><SelectItem value="utc">UTC</SelectItem><SelectItem value="gmt">GMT</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Currency</Label>
                <Select defaultValue="inr"><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="inr">₹ INR</SelectItem><SelectItem value="usd">$ USD</SelectItem><SelectItem value="eur">€ EUR</SelectItem></SelectContent>
                </Select>
              </div>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}