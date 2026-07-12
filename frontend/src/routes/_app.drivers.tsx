import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, MoreHorizontal, Eye, Pencil, Trash2, Star } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { StatusBadge } from "@/components/app/status-badge";
import { DataToolbar } from "@/components/app/data-toolbar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { drivers } from "@/lib/mock-data";
import { ProtectedRoute, PermissionGuard } from "@/components/app/guards";

export const Route = createFileRoute("/_app/drivers")({ component: DriversPage });

function DriversPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => drivers.filter((d) => `${d.name} ${d.license} ${d.phone}`.toLowerCase().includes(q.toLowerCase())), [q]);
  return (
    <ProtectedRoute permissions={["view:drivers"]}>
    <PageContainer>
      <SectionCard
        title={<>Drivers <span className="ml-2 text-xs font-normal text-muted-foreground">({filtered.length})</span></>}
        description="Roster, licenses, safety scores"
        actions={
          <PermissionGuard permission="create:drivers">
            <Button className="h-9 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]"><Plus className="mr-1.5 h-4 w-4" />Add Driver</Button>
          </PermissionGuard>
        }
      >
        <div className="mb-4"><DataToolbar placeholder="Search by name, phone or license…" onSearch={setQ} /></div>
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/40 hover:bg-secondary/40">
                <TableHead>Driver</TableHead>
                <TableHead>License</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Safety score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>License expiry</TableHead>
                <TableHead className="w-14 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((d) => (
                <TableRow key={d.id} className="hover:bg-secondary/30">
                  <TableCell>
                    <Link to="/drivers/$id" params={{ id: d.id }} className="group flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                          {d.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="truncate font-medium group-hover:text-primary">{d.name}</div>
                        <div className="truncate text-[11px] text-muted-foreground">{d.email}</div>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{d.license}</TableCell>
                  <TableCell className="text-sm">{d.phone}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 fill-[color:var(--warning)] text-[color:var(--warning)]" />
                      <span className="font-medium">{d.safetyScore}</span>
                      <span className="text-xs text-muted-foreground">/100</span>
                    </div>
                  </TableCell>
                  <TableCell><StatusBadge status={d.status} /></TableCell>
                  <TableCell className="text-sm">{d.licenseExpiry}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button size="icon" variant="ghost" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild><Link to="/drivers/$id" params={{ id: d.id }}><Eye className="mr-2 h-3.5 w-3.5" />Profile</Link></DropdownMenuItem>
                        <PermissionGuard permission="edit:drivers">
                          <DropdownMenuItem><Pencil className="mr-2 h-3.5 w-3.5" />Edit</DropdownMenuItem>
                        </PermissionGuard>
                        <PermissionGuard permission="suspend:drivers">
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-3.5 w-3.5" />Remove</DropdownMenuItem>
                        </PermissionGuard>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </SectionCard>
    </PageContainer>
    </ProtectedRoute>
  );
}