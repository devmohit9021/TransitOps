import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { AuthShell } from "@/components/app/auth-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/forgot-password")({ component: ForgotPage });

function ForgotPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 600);
  };
  return (
    <AuthShell
      title="Reset your password"
      subtitle="We'll email you a secure link to reset your password."
      footer={<>Back to <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link></>}
    >
      {sent ? (
        <div className="rounded-xl border bg-secondary/40 p-5 text-center">
          <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-[oklch(0.68_0.16_155/0.15)]">
            <CheckCircle2 className="h-5 w-5 text-[color:var(--success)]" />
          </div>
          <div className="mt-3 text-sm font-medium">Check your inbox</div>
          <div className="mt-1 text-xs text-muted-foreground">If an account exists we've sent a password reset link.</div>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Work email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="email" type="email" className="pl-9 h-11" required />
            </div>
          </div>
          <Button type="submit" disabled={loading} className="h-11 w-full bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
            {loading ? "Sending…" : (<>Send reset link <ArrowRight className="ml-1 h-4 w-4" /></>)}
          </Button>
        </form>
      )}
    </AuthShell>
  );
}