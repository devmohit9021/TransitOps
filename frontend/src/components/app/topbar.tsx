import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  Search,
  Moon,
  Sun,
  Settings,
  UserCircle,
  LogOut,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useTheme } from "@/components/theme-provider";

import { useAuth } from "@/lib/auth-context";

const titles: Record<string, { title: string; crumbs: { label: string; to?: string }[] }> = {
  "/dashboard": { title: "Dashboard", crumbs: [{ label: "Overview" }, { label: "Dashboard" }] },
  "/vehicles": { title: "Vehicles", crumbs: [{ label: "Fleet" }, { label: "Vehicles" }] },
  "/drivers": { title: "Drivers", crumbs: [{ label: "Fleet" }, { label: "Drivers" }] },
  "/trips": { title: "Trip Management", crumbs: [{ label: "Operations" }, { label: "Trips" }] },
  "/maintenance": { title: "Maintenance", crumbs: [{ label: "Operations" }, { label: "Maintenance" }] },
  "/fuel": { title: "Fuel Logs", crumbs: [{ label: "Operations" }, { label: "Fuel Logs" }] },
  "/expenses": { title: "Expense Management", crumbs: [{ label: "Operations" }, { label: "Expenses" }] },
  "/reports": { title: "Reports", crumbs: [{ label: "Insights" }, { label: "Reports" }] },
  "/analytics": { title: "Analytics", crumbs: [{ label: "Insights" }, { label: "Analytics" }] },
  "/settings": { title: "Settings", crumbs: [{ label: "Account" }, { label: "Settings" }] },
  "/profile": { title: "Profile", crumbs: [{ label: "Account" }, { label: "Profile" }] },
};

export function Topbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { theme, toggle } = useTheme();
  const { user, switchRole, logout } = useAuth();
  const navigate = useNavigate();
  const entry =
    titles[pathname] ??
    (pathname.startsWith("/vehicles/")
      ? { title: "Vehicle Details", crumbs: [{ label: "Fleet" }, { label: "Vehicles", to: "/vehicles" }, { label: "Details" }] }
      : pathname.startsWith("/drivers/")
        ? { title: "Driver Profile", crumbs: [{ label: "Fleet" }, { label: "Drivers", to: "/drivers" }, { label: "Profile" }] }
        : pathname.startsWith("/trips/")
          ? { title: "Trip Details", crumbs: [{ label: "Operations" }, { label: "Trips", to: "/trips" }, { label: "Details" }] }
          : { title: "TransitOps", crumbs: [{ label: "Home" }] });

  return (
    <header className="sticky top-0 z-30 flex flex-col border-b bg-background/80 backdrop-blur-lg">
      <div className="flex h-14 items-center gap-2 px-3 sm:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-1 h-5" />
        <nav className="hidden items-center gap-1.5 text-xs text-muted-foreground md:flex">
          {entry.crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3 w-3" />}
              {c.to ? (
                <Link to={c.to} className="hover:text-foreground">
                  {c.label}
                </Link>
              ) : (
                <span className={i === entry.crumbs.length - 1 ? "font-medium text-foreground" : ""}>
                  {c.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden lg:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search trips, vehicles, drivers…"
              className="h-9 w-[320px] rounded-lg border-input bg-secondary/50 pl-9 text-sm"
            />
            <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 select-none rounded border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground xl:inline-block">
              ⌘K
            </kbd>
          </div>

          <Button size="icon" variant="ghost" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive ring-2 ring-background" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex items-center justify-between">
                <span>Notifications</span>
                <Badge variant="secondary" className="rounded-full text-[10px]">3 new</Badge>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {[
                { t: "License expiring", d: "Ahmed Ali — expires 15 Aug 2026" },
                { t: "Trip delayed", d: "TRP-2601-118 slowed near Pune toll plaza" },
                { t: "Maintenance due", d: "TX-4421 brake service in 3 days" },
              ].map((n, i) => (
                <DropdownMenuItem key={i} className="flex flex-col items-start gap-0.5 py-2">
                  <div className="text-sm font-medium">{n.t}</div>
                  <div className="text-xs text-muted-foreground">{n.d}</div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-secondary/70">
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="bg-primary text-xs font-medium text-primary-foreground">
                    {user?.name.split(" ").map((n: string) => n[0]).join("") || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden text-left sm:block">
                  <div className="text-xs font-medium leading-tight">{user?.name || "User"}</div>
                  <div className="text-[10px] leading-tight text-muted-foreground">{user?.role || "Role"}</div>
                </div>
                <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/profile" className="cursor-pointer"><UserCircle className="mr-2 h-4 w-4" /> Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/settings" className="cursor-pointer"><Settings className="mr-2 h-4 w-4" /> Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Switch Role (Dev)</DropdownMenuLabel>
              {["ADMIN", "FLEET_MANAGER", "DISPATCHER", "SAFETY_OFFICER", "FINANCIAL_ANALYST"].map((r) => (
                <DropdownMenuItem 
                  key={r} 
                  className={`cursor-pointer text-xs ${user?.role === r ? 'bg-secondary/50 font-medium' : ''}`}
                  onClick={() => switchRole(r as any)}
                >
                  {r.replace("_", " ")}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="cursor-pointer" 
                onClick={async () => { await logout(); navigate({ to: '/login' }); }}
              >
                <LogOut className="mr-2 h-4 w-4" /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t bg-secondary/30 px-3 py-2.5 sm:px-6">
        <h1 className="text-lg font-semibold tracking-tight">{entry.title}</h1>
        <div className="text-xs text-muted-foreground">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" })}
        </div>
      </div>
    </header>
  );
}