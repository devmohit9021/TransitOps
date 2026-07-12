import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Truck,
  Users,
  Route as RouteIcon,
  Wrench,
  Fuel,
  Receipt,
  FileBarChart,
  LineChart,
  Settings,
  UserCircle,
  LogOut,
  Boxes,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useAuth } from "@/lib/auth-context";

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (url: string) => pathname === url || pathname.startsWith(url + "/");
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  if (!user) return null;

  // Base items everyone has
  const primary = [{ title: "Dashboard", url: "/dashboard", icon: LayoutDashboard }];
  // Dynamic sections based on Role
  let fleet: any[] = [];
  let ops: any[] = [];
  let insights: any[] = [];
  let account = [
    { title: "Settings", url: "/settings", icon: Settings },
    { title: "Profile", url: "/profile", icon: UserCircle },
  ];

  switch (user.role) {
    case "FLEET_MANAGER":
      fleet = [
        { title: "Vehicles", url: "/vehicles", icon: Truck },
      ];
      ops = [
        { title: "Maintenance", url: "/maintenance", icon: Wrench },
      ];
      insights = [
        { title: "Fleet Reports", url: "/reports", icon: FileBarChart },
        { title: "Fleet Analytics", url: "/analytics", icon: LineChart },
      ];
      break;
    case "DISPATCHER":
      ops = [
        { title: "Trips", url: "/trips", icon: RouteIcon },
      ];
      fleet = [
        { title: "Available Vehicles", url: "/vehicles", icon: Truck },
        { title: "Available Drivers", url: "/drivers", icon: Users },
      ];
      account = [
        { title: "Profile", url: "/profile", icon: UserCircle },
      ];
      break;
    case "SAFETY_OFFICER":
      fleet = [
        { title: "Drivers", url: "/drivers", icon: Users },
      ];
      insights = [
        { title: "Compliance Reports", url: "/reports", icon: FileBarChart },
      ];
      break;
    case "FINANCIAL_ANALYST":
      ops = [
        { title: "Fuel Logs", url: "/fuel", icon: Fuel },
        { title: "Expenses", url: "/expenses", icon: Receipt },
      ];
      insights = [
        { title: "Reports", url: "/reports", icon: FileBarChart },
        { title: "Analytics", url: "/analytics", icon: LineChart },
      ];
      break;
  }

  const Section = ({ label, items }: { label: string; items: any[] }) => {
    if (items.length === 0) return null;
    return (
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {items.map((item) => {
              const active = isActive(item.url);
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={active}
                    tooltip={item.title}
                    className="data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[active=true]:font-medium h-10"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="h-[18px] w-[18px] shrink-0" />
                      <span className="truncate">{item.title}</span>
                      {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/dashboard" className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-primary)] shadow-[var(--shadow-elegant)]">
            <Boxes className="h-5 w-5 text-primary-foreground" strokeWidth={2.4} />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold tracking-tight">TransitOps</div>
              <div className="truncate text-[11px] text-muted-foreground">Fleet Suite v2.6</div>
            </div>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        <Section label="Overview" items={primary} />
        <Section label="Fleet" items={fleet} />
        <Section label="Operations" items={ops} />
        <Section label="Insights" items={insights} />
        <Section label="Account" items={account} />
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild={false}
              tooltip="Logout"
              className="h-10 cursor-pointer"
              onClick={async () => { await logout(); navigate({ to: '/login' }); }}
            >
              <LogOut className="h-[18px] w-[18px]" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}