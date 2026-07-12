import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, ArrowRight, Github } from "lucide-react";
import { AuthShell } from "@/components/app/auth-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { Role } from "@/lib/permissions";

export const Route = createFileRoute("/login")({ component: LoginPage });

// Role → seeded email mapping for quick demo login
const DEMO_CREDENTIALS: Record<Role, { email: string; password: string }> = {
  FLEET_MANAGER:    { email: "fleet@transitops.com",    password: "password123" },
  DISPATCHER:       { email: "dispatch@transitops.com", password: "password123" },
  SAFETY_OFFICER:   { email: "safety@transitops.com",   password: "password123" },
  FINANCIAL_ANALYST:{ email: "finance@transitops.com",  password: "password123" },
};

function LoginPage() {
  const navigate = useNavigate();
  const { login, switchRole } = useAuth();
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>("FLEET_MANAGER");
  const [email, setEmail] = useState(DEMO_CREDENTIALS.FLEET_MANAGER.email);
  const [password, setPassword] = useState("password123");

  const handleRoleChange = (role: Role) => {
    setSelectedRole(role);
    setEmail(DEMO_CREDENTIALS[role].email);
    setPassword("password123");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back! Redirecting to dashboard…");
      navigate({ to: "/dashboard" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed";
      // Fallback to demo mode if backend is not reachable
      if (message.includes("fetch") || message.includes("network") || message.includes("Failed to fetch")) {
        toast.warning("Backend offline — using demo mode");
        switchRole(selectedRole);
        navigate({ to: "/dashboard" });
      } else {
        toast.error(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Sign in to TransitOps"
      subtitle="Enter your credentials to access your fleet operations center."
      footer={<>Don't have an account? <Link to="/register" className="font-medium text-primary hover:underline">Create one</Link></>}
    >
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Select value={selectedRole} onValueChange={(val) => handleRoleChange(val as Role)} required>
            <SelectTrigger id="role" className="h-11">
              <SelectValue placeholder="Select your role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="FLEET_MANAGER">Fleet Manager</SelectItem>
              <SelectItem value="DISPATCHER">Dispatcher</SelectItem>
              <SelectItem value="SAFETY_OFFICER">Safety Officer</SelectItem>
              <SelectItem value="FINANCIAL_ANALYST">Financial Analyst</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="pl-9 h-11" required />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">Forgot?</Link>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="pl-9 h-11" required />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <Checkbox defaultChecked /> Keep me signed in for 30 days
        </label>
        <Button type="submit" disabled={loading} className="h-11 w-full bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)] hover:opacity-95">
          {loading ? "Signing in…" : (<>Sign in <ArrowRight className="ml-1 h-4 w-4" /></>)}
        </Button>
        <div className="flex items-center gap-3 py-1"><Separator className="flex-1" /><span className="text-[11px] uppercase tracking-wider text-muted-foreground">or</span><Separator className="flex-1" /></div>
        <Button type="button" variant="outline" className="h-11 w-full">
          <Github className="mr-2 h-4 w-4" /> Continue with SSO
        </Button>
      </form>
    </AuthShell>
  );
}