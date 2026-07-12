import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Boxes, ShieldCheck, TrendingUp, MapPin } from "lucide-react";

export function AuthShell({
  title, subtitle, children, footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[1.05fr_1fr]">
      {/* Left / marketing */}
      <div className="relative hidden overflow-hidden bg-[image:var(--gradient-primary)] p-10 text-primary-foreground lg:flex lg:flex-col">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_10%,white,transparent_40%),radial-gradient(circle_at_80%_90%,white,transparent_40%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative flex items-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 backdrop-blur ring-1 ring-white/25">
            <Boxes className="h-5 w-5" strokeWidth={2.4} />
          </div>
          <div className="text-sm font-semibold tracking-tight">TransitOps</div>
        </div>
        <div className="relative mt-auto space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
          >
            Run your fleet like a mission-critical operation.
          </motion.h2>
          <p className="max-w-md text-sm/relaxed text-primary-foreground/80">
            Live dispatch, driver telemetry, fuel intelligence and maintenance forecasting — every kilometre, in one platform.
          </p>
          <div className="grid max-w-md gap-3 pt-2">
            {[
              { icon: MapPin, t: "247 vehicles tracked live", d: "Real-time ETA and geofence alerts across 12 corridors" },
              { icon: TrendingUp, t: "18.4% cost per km reduction", d: "Powered by fuel & maintenance ML advisories" },
              { icon: ShieldCheck, t: "SOC 2 · ISO 27001", d: "Enterprise-grade security by design" },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                className="flex items-start gap-3 rounded-xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur"
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/15">
                  <f.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium">{f.t}</div>
                  <div className="text-xs text-primary-foreground/70">{f.d}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="relative mt-10 text-xs text-primary-foreground/70">
          Trusted by 340+ logistics teams worldwide
        </div>
      </div>

      {/* Right / form */}
      <div className="flex flex-col bg-background">
        <div className="flex items-center justify-between p-6 lg:hidden">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[image:var(--gradient-primary)]">
              <Boxes className="h-5 w-5 text-primary-foreground" strokeWidth={2.4} />
            </div>
            <span className="text-sm font-semibold">TransitOps</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="w-full max-w-md space-y-6"
          >
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
            {children}
            {footer && <div className="text-center text-sm text-muted-foreground">{footer}</div>}
          </motion.div>
        </div>
        <div className="border-t p-4 text-center text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} TransitOps Systems · Enterprise Fleet Suite
        </div>
      </div>
    </div>
  );
}