export type Role = "FLEET_MANAGER" | "DISPATCHER" | "SAFETY_OFFICER" | "FINANCIAL_ANALYST";

export type Permission =
  // Vehicles
  | "view:vehicles"
  | "create:vehicles"
  | "edit:vehicles"
  | "delete:vehicles"
  | "manage:vehicle_documents"
  // Drivers
  | "view:drivers"
  | "create:drivers"
  | "edit:drivers"
  | "suspend:drivers"
  // Trips
  | "view:trips"
  | "create:trips"
  | "dispatch:trips"
  | "complete:trips"
  // Maintenance
  | "view:maintenance"
  | "schedule:maintenance"
  // Financial
  | "view:fuel"
  | "record:fuel"
  | "view:expenses"
  | "record:expenses"
  // Insights
  | "view:reports"
  | "export:reports"
  | "view:analytics"
  // Admin
  | "manage:users"
  | "manage:roles"
  | "view:audit_logs";

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  FLEET_MANAGER: [
    "view:vehicles", "create:vehicles", "edit:vehicles", "delete:vehicles", "manage:vehicle_documents",
    "view:trips", // View only
    "view:maintenance", "schedule:maintenance",
    "view:reports", "view:analytics"
  ],
  DISPATCHER: [
    "view:vehicles", // View only (available vehicles)
    "view:drivers", // View only (available drivers)
    "view:trips", "create:trips", "dispatch:trips", "complete:trips"
  ],
  SAFETY_OFFICER: [
    "view:drivers", "create:drivers", "edit:drivers", "suspend:drivers",
    "view:trips", // View only
    "view:reports" // Compliance reports
  ],
  FINANCIAL_ANALYST: [
    "view:maintenance", // View only
    "view:fuel", "record:fuel",
    "view:expenses", "record:expenses",
    "view:reports", "export:reports", "view:analytics"
  ]
};

export const hasPermission = (userRole: Role | null, requiredPermission: Permission): boolean => {
  if (!userRole) return false;
  const permissions = ROLE_PERMISSIONS[userRole] || [];
  return permissions.includes(requiredPermission);
};
