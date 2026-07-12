import React, { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { Permission, Role, hasPermission } from "@/lib/permissions";

interface PermissionGuardProps {
  permission: Permission;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function PermissionGuard({ permission, children, fallback = null }: PermissionGuardProps) {
  const { user } = useAuth();
  
  if (hasPermission(user?.role || null, permission)) {
    return <>{children}</>;
  }
  
  return <>{fallback}</>;
}

interface RoleGuardProps {
  roles: Role[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function RoleGuard({ roles, children, fallback = null }: RoleGuardProps) {
  const { user } = useAuth();
  
  if (user && roles.includes(user.role)) {
    return <>{children}</>;
  }
  
  return <>{fallback}</>;
}

interface ProtectedRouteProps {
  roles?: Role[];
  permissions?: Permission[];
  children: React.ReactNode;
}

export function ProtectedRoute({ roles, permissions, children }: ProtectedRouteProps) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.navigate({ to: "/login" });
      return;
    }

    let hasAccess = true;

    if (roles && !roles.includes(user.role)) {
      hasAccess = false;
    }

    if (permissions) {
      const hasAllPermissions = permissions.every(p => hasPermission(user.role, p));
      if (!hasAllPermissions) {
        hasAccess = false;
      }
    }

    if (!hasAccess) {
      toast.error("Permission Denied", {
        description: "You do not have access to view this page.",
      });
      router.navigate({ to: "/dashboard" });
    }
  }, [user, roles, permissions, router]);

  // If validation fails, don't render children (redirect will happen)
  if (!user) return null;
  if (roles && !roles.includes(user.role)) return null;
  if (permissions && !permissions.every(p => hasPermission(user.role, p))) return null;

  return <>{children}</>;
}
