// Realistic mock data for TransitOps demo

export type VehicleStatus = "available" | "on-trip" | "maintenance" | "inactive";
export type TripStatus = "draft" | "dispatched" | "in-progress" | "completed" | "cancelled";
export type DriverStatus = "active" | "on-leave" | "on-trip" | "inactive";

export interface Vehicle {
  id: string;
  vehicleNumber: string;
  registration: string;
  name: string;
  model: string;
  type: "Truck" | "Van" | "Trailer" | "Container" | "Reefer";
  capacity: string;
  status: VehicleStatus;
  odometer: number;
  fuelEfficiency: number;
  lastService: string;
  assignedDriver?: string;
  image?: string;
}

export interface Driver {
  id: string;
  name: string;
  license: string;
  phone: string;
  email: string;
  safetyScore: number;
  status: DriverStatus;
  licenseExpiry: string;
  experience: number;
  trips: number;
  avatar?: string;
}

export interface Trip {
  id: string;
  tripNumber: string;
  driverId: string;
  driverName: string;
  vehicleId: string;
  vehicleNumber: string;
  source: string;
  destination: string;
  cargoWeight: number;
  distance: number;
  status: TripStatus;
  revenue: number;
  scheduled: string;
}

export interface Maintenance {
  id: string;
  vehicleNumber: string;
  type: string;
  workshop: string;
  cost: number;
  status: "scheduled" | "in-progress" | "completed";
  startDate: string;
  endDate: string;
}

export interface FuelLog {
  id: string;
  vehicleNumber: string;
  driverName: string;
  quantity: number;
  pricePerLiter: number;
  cost: number;
  mileage: number;
  date: string;
}

export interface Expense {
  id: string;
  type: string;
  vehicleNumber: string;
  tripNumber?: string;
  vendor: string;
  amount: number;
  status: "pending" | "approved" | "rejected";
  date: string;
}

export const vehicles: Vehicle[] = [
  { id: "v1", vehicleNumber: "TX-8842", registration: "MH12 AB 8842", name: "Titan Hauler 01", model: "Volvo FH16", type: "Truck", capacity: "18 tons", status: "on-trip", odometer: 124580, fuelEfficiency: 4.2, lastService: "2025-11-14", assignedDriver: "Rajesh Kumar" },
  { id: "v2", vehicleNumber: "TX-8843", registration: "MH12 AB 8843", name: "Titan Hauler 02", model: "Scania R500", type: "Truck", capacity: "20 tons", status: "available", odometer: 89230, fuelEfficiency: 4.6, lastService: "2026-01-08" },
  { id: "v3", vehicleNumber: "TX-2201", registration: "KA05 CX 2201", name: "Voyager Reefer 01", model: "Tata Prima 4030", type: "Reefer", capacity: "12 tons", status: "maintenance", odometer: 210450, fuelEfficiency: 3.8, lastService: "2026-06-22" },
  { id: "v4", vehicleNumber: "TX-5567", registration: "DL01 KH 5567", name: "SwiftCargo Van", model: "Ashok Leyland Dost", type: "Van", capacity: "1.5 tons", status: "on-trip", odometer: 45210, fuelEfficiency: 12.4, lastService: "2026-05-30", assignedDriver: "Priya Sharma" },
  { id: "v5", vehicleNumber: "TX-9910", registration: "TN22 QR 9910", name: "MegaLoad Trailer", model: "BharatBenz 4028", type: "Trailer", capacity: "30 tons", status: "available", odometer: 178900, fuelEfficiency: 3.4, lastService: "2026-04-11" },
  { id: "v6", vehicleNumber: "TX-3388", registration: "GJ01 PQ 3388", name: "ContainerX 01", model: "Volvo FMX", type: "Container", capacity: "25 tons", status: "on-trip", odometer: 156700, fuelEfficiency: 3.9, lastService: "2026-03-19", assignedDriver: "Ahmed Ali" },
  { id: "v7", vehicleNumber: "TX-4421", registration: "UP16 VW 4421", name: "Titan Hauler 03", model: "Scania G460", type: "Truck", capacity: "22 tons", status: "available", odometer: 67340, fuelEfficiency: 4.5, lastService: "2026-06-01" },
  { id: "v8", vehicleNumber: "TX-7734", registration: "RJ14 LM 7734", name: "Voyager Reefer 02", model: "Tata Signa", type: "Reefer", capacity: "14 tons", status: "inactive", odometer: 245600, fuelEfficiency: 3.6, lastService: "2025-12-04" },
  { id: "v9", vehicleNumber: "TX-6612", registration: "MH14 ST 6612", name: "SwiftCargo Van 02", model: "Mahindra Bolero Pickup", type: "Van", capacity: "1.2 tons", status: "on-trip", odometer: 38900, fuelEfficiency: 13.1, lastService: "2026-06-15", assignedDriver: "Sunita Verma" },
  { id: "v10", vehicleNumber: "TX-1104", registration: "HR26 EF 1104", name: "MegaLoad Trailer 02", model: "BharatBenz 5028", type: "Trailer", capacity: "35 tons", status: "maintenance", odometer: 198700, fuelEfficiency: 3.2, lastService: "2026-06-25" },
];

export const drivers: Driver[] = [
  { id: "d1", name: "Rajesh Kumar", license: "MH-1220190001234", phone: "+91 98765 43210", email: "rajesh.kumar@transitops.co", safetyScore: 94, status: "on-trip", licenseExpiry: "2028-04-11", experience: 12, trips: 348 },
  { id: "d2", name: "Priya Sharma", license: "DL-0120200004567", phone: "+91 99876 54321", email: "priya.sharma@transitops.co", safetyScore: 97, status: "on-trip", licenseExpiry: "2027-08-22", experience: 8, trips: 214 },
  { id: "d3", name: "Ahmed Ali", license: "GJ-0120170007890", phone: "+91 90123 45678", email: "ahmed.ali@transitops.co", safetyScore: 89, status: "on-trip", licenseExpiry: "2026-08-15", experience: 15, trips: 512 },
  { id: "d4", name: "Sunita Verma", license: "MH-1420210012345", phone: "+91 91234 56789", email: "sunita.verma@transitops.co", safetyScore: 92, status: "on-trip", licenseExpiry: "2029-02-05", experience: 6, trips: 142 },
  { id: "d5", name: "Vikram Singh", license: "UP-1620160054321", phone: "+91 93456 78901", email: "vikram.singh@transitops.co", safetyScore: 88, status: "active", licenseExpiry: "2026-11-30", experience: 18, trips: 674 },
  { id: "d6", name: "Anita Rao", license: "KA-0520180098765", phone: "+91 94567 89012", email: "anita.rao@transitops.co", safetyScore: 95, status: "on-leave", licenseExpiry: "2028-06-14", experience: 10, trips: 289 },
  { id: "d7", name: "Sanjay Patel", license: "GJ-0120190043210", phone: "+91 95678 90123", email: "sanjay.patel@transitops.co", safetyScore: 91, status: "active", licenseExpiry: "2027-03-28", experience: 9, trips: 236 },
  { id: "d8", name: "Meena Iyer", license: "TN-2220200076543", phone: "+91 96789 01234", email: "meena.iyer@transitops.co", safetyScore: 96, status: "active", licenseExpiry: "2028-12-01", experience: 7, trips: 168 },
];

export const trips: Trip[] = [
  { id: "t1", tripNumber: "TRP-2601-118", driverId: "d1", driverName: "Rajesh Kumar", vehicleId: "v1", vehicleNumber: "TX-8842", source: "Mumbai, MH", destination: "Bengaluru, KA", cargoWeight: 16.5, distance: 984, status: "in-progress", revenue: 145000, scheduled: "2026-07-11" },
  { id: "t2", tripNumber: "TRP-2601-119", driverId: "d2", driverName: "Priya Sharma", vehicleId: "v4", vehicleNumber: "TX-5567", source: "Delhi, DL", destination: "Jaipur, RJ", cargoWeight: 1.2, distance: 281, status: "in-progress", revenue: 32000, scheduled: "2026-07-12" },
  { id: "t3", tripNumber: "TRP-2601-120", driverId: "d3", driverName: "Ahmed Ali", vehicleId: "v6", vehicleNumber: "TX-3388", source: "Ahmedabad, GJ", destination: "Chennai, TN", cargoWeight: 24.0, distance: 1836, status: "in-progress", revenue: 218000, scheduled: "2026-07-10" },
  { id: "t4", tripNumber: "TRP-2601-121", driverId: "d4", driverName: "Sunita Verma", vehicleId: "v9", vehicleNumber: "TX-6612", source: "Pune, MH", destination: "Nashik, MH", cargoWeight: 0.9, distance: 210, status: "dispatched", revenue: 18500, scheduled: "2026-07-12" },
  { id: "t5", tripNumber: "TRP-2601-122", driverId: "d5", driverName: "Vikram Singh", vehicleId: "v7", vehicleNumber: "TX-4421", source: "Lucknow, UP", destination: "Kolkata, WB", cargoWeight: 19.4, distance: 1006, status: "draft", revenue: 156000, scheduled: "2026-07-13" },
  { id: "t6", tripNumber: "TRP-2601-117", driverId: "d7", driverName: "Sanjay Patel", vehicleId: "v2", vehicleNumber: "TX-8843", source: "Surat, GJ", destination: "Indore, MP", cargoWeight: 17.8, distance: 526, status: "completed", revenue: 74000, scheduled: "2026-07-09" },
  { id: "t7", tripNumber: "TRP-2601-116", driverId: "d8", driverName: "Meena Iyer", vehicleId: "v5", vehicleNumber: "TX-9910", source: "Coimbatore, TN", destination: "Cochin, KL", cargoWeight: 28.5, distance: 191, status: "completed", revenue: 42000, scheduled: "2026-07-08" },
  { id: "t8", tripNumber: "TRP-2601-115", driverId: "d1", driverName: "Rajesh Kumar", vehicleId: "v1", vehicleNumber: "TX-8842", source: "Mumbai, MH", destination: "Hyderabad, TS", cargoWeight: 15.2, distance: 711, status: "completed", revenue: 98000, scheduled: "2026-07-06" },
  { id: "t9", tripNumber: "TRP-2601-114", driverId: "d2", driverName: "Priya Sharma", vehicleId: "v4", vehicleNumber: "TX-5567", source: "Delhi, DL", destination: "Chandigarh, PB", cargoWeight: 1.1, distance: 250, status: "cancelled", revenue: 0, scheduled: "2026-07-05" },
];

export const maintenance: Maintenance[] = [
  { id: "m1", vehicleNumber: "TX-2201", type: "Engine Overhaul", workshop: "Volvo Certified Pune", cost: 148500, status: "in-progress", startDate: "2026-07-05", endDate: "2026-07-14" },
  { id: "m2", vehicleNumber: "TX-1104", type: "Transmission Repair", workshop: "BharatBenz Care Delhi", cost: 82000, status: "in-progress", startDate: "2026-07-08", endDate: "2026-07-13" },
  { id: "m3", vehicleNumber: "TX-8843", type: "Tyre Replacement (6)", workshop: "MRF Zone Mumbai", cost: 96000, status: "scheduled", startDate: "2026-07-18", endDate: "2026-07-19" },
  { id: "m4", vehicleNumber: "TX-4421", type: "Brake System Service", workshop: "Scania Service Lucknow", cost: 34500, status: "scheduled", startDate: "2026-07-20", endDate: "2026-07-21" },
  { id: "m5", vehicleNumber: "TX-7734", type: "AC & Cold-Chain Check", workshop: "ReeferTech Rajasthan", cost: 22000, status: "completed", startDate: "2026-06-28", endDate: "2026-06-29" },
  { id: "m6", vehicleNumber: "TX-9910", type: "Annual Inspection", workshop: "BharatBenz Care Chennai", cost: 18500, status: "completed", startDate: "2026-06-15", endDate: "2026-06-16" },
];

export const fuelLogs: FuelLog[] = [
  { id: "f1", vehicleNumber: "TX-8842", driverName: "Rajesh Kumar", quantity: 210, pricePerLiter: 96.4, cost: 20244, mileage: 4.2, date: "2026-07-11" },
  { id: "f2", vehicleNumber: "TX-5567", driverName: "Priya Sharma", quantity: 42, pricePerLiter: 94.8, cost: 3982, mileage: 12.6, date: "2026-07-11" },
  { id: "f3", vehicleNumber: "TX-3388", driverName: "Ahmed Ali", quantity: 260, pricePerLiter: 96.2, cost: 25012, mileage: 3.9, date: "2026-07-10" },
  { id: "f4", vehicleNumber: "TX-6612", driverName: "Sunita Verma", quantity: 38, pricePerLiter: 95.1, cost: 3614, mileage: 13.0, date: "2026-07-10" },
  { id: "f5", vehicleNumber: "TX-8843", driverName: "Sanjay Patel", quantity: 195, pricePerLiter: 95.9, cost: 18700, mileage: 4.6, date: "2026-07-09" },
  { id: "f6", vehicleNumber: "TX-4421", driverName: "Vikram Singh", quantity: 220, pricePerLiter: 96.0, cost: 21120, mileage: 4.4, date: "2026-07-08" },
  { id: "f7", vehicleNumber: "TX-9910", driverName: "Meena Iyer", quantity: 145, pricePerLiter: 96.7, cost: 14022, mileage: 3.4, date: "2026-07-08" },
  { id: "f8", vehicleNumber: "TX-8842", driverName: "Rajesh Kumar", quantity: 200, pricePerLiter: 96.4, cost: 19280, mileage: 4.3, date: "2026-07-06" },
];

export const expenses: Expense[] = [
  { id: "e1", type: "Toll", vehicleNumber: "TX-8842", tripNumber: "TRP-2601-118", vendor: "FASTag NHAI", amount: 3450, status: "approved", date: "2026-07-11" },
  { id: "e2", type: "Fuel", vehicleNumber: "TX-3388", tripNumber: "TRP-2601-120", vendor: "IOCL Karnal", amount: 25012, status: "approved", date: "2026-07-10" },
  { id: "e3", type: "Driver Allowance", vehicleNumber: "TX-6612", tripNumber: "TRP-2601-121", vendor: "Internal Payroll", amount: 1800, status: "pending", date: "2026-07-12" },
  { id: "e4", type: "Repairs", vehicleNumber: "TX-2201", vendor: "Volvo Certified Pune", amount: 148500, status: "approved", date: "2026-07-05" },
  { id: "e5", type: "Parking", vehicleNumber: "TX-9910", tripNumber: "TRP-2601-116", vendor: "Cochin Port Trust", amount: 950, status: "approved", date: "2026-07-08" },
  { id: "e6", type: "Permit", vehicleNumber: "TX-4421", vendor: "RTO Uttar Pradesh", amount: 4200, status: "pending", date: "2026-07-09" },
  { id: "e7", type: "Insurance", vehicleNumber: "TX-8843", vendor: "ICICI Lombard", amount: 62000, status: "approved", date: "2026-07-01" },
  { id: "e8", type: "Tyre", vehicleNumber: "TX-1104", vendor: "MRF Zone Delhi", amount: 34000, status: "rejected", date: "2026-07-04" },
];

// Chart data
export const monthlyTrips = [
  { month: "Jan", trips: 148, revenue: 12.4 },
  { month: "Feb", trips: 156, revenue: 13.1 },
  { month: "Mar", trips: 172, revenue: 14.8 },
  { month: "Apr", trips: 168, revenue: 14.2 },
  { month: "May", trips: 194, revenue: 16.7 },
  { month: "Jun", trips: 218, revenue: 19.2 },
  { month: "Jul", trips: 236, revenue: 21.4 },
];

export const revenueOverview = [
  { month: "Jan", revenue: 12400000, cost: 8100000 },
  { month: "Feb", revenue: 13100000, cost: 8400000 },
  { month: "Mar", revenue: 14800000, cost: 9200000 },
  { month: "Apr", revenue: 14200000, cost: 9000000 },
  { month: "May", revenue: 16700000, cost: 10100000 },
  { month: "Jun", revenue: 19200000, cost: 11400000 },
  { month: "Jul", revenue: 21400000, cost: 12200000 },
];

export const fuelConsumption = [
  { week: "W1", liters: 4820 },
  { week: "W2", liters: 5140 },
  { week: "W3", liters: 4930 },
  { week: "W4", liters: 5460 },
  { week: "W5", liters: 5210 },
  { week: "W6", liters: 5680 },
];

export const vehicleStatusDist = [
  { name: "On Trip", value: 24, fill: "var(--color-chart-1)" },
  { name: "Available", value: 18, fill: "var(--color-chart-2)" },
  { name: "Maintenance", value: 6, fill: "var(--color-chart-3)" },
  { name: "Inactive", value: 4, fill: "var(--color-chart-5)" },
];

export const driverStatusDist = [
  { name: "Active", value: 42, fill: "var(--color-chart-2)" },
  { name: "On Trip", value: 28, fill: "var(--color-chart-1)" },
  { name: "On Leave", value: 6, fill: "var(--color-chart-3)" },
  { name: "Inactive", value: 3, fill: "var(--color-chart-5)" },
];

export const expenseBreakdown = [
  { name: "Fuel", value: 42, fill: "var(--color-chart-1)" },
  { name: "Maintenance", value: 21, fill: "var(--color-chart-3)" },
  { name: "Tolls", value: 12, fill: "var(--color-chart-2)" },
  { name: "Driver Pay", value: 18, fill: "var(--color-chart-4)" },
  { name: "Other", value: 7, fill: "var(--color-chart-5)" },
];

export const recentActivity = [
  { id: "a1", who: "Rajesh Kumar", action: "started trip", target: "TRP-2601-118 → Bengaluru", time: "12 min ago" },
  { id: "a2", who: "Ops Team", action: "approved expense", target: "₹3,450 — FASTag NHAI", time: "34 min ago" },
  { id: "a3", who: "Priya Sharma", action: "logged fuel", target: "42 L on TX-5567", time: "1 hr ago" },
  { id: "a4", who: "System", action: "flagged maintenance", target: "TX-4421 brake service", time: "2 hr ago" },
  { id: "a5", who: "Ahmed Ali", action: "completed leg", target: "Surat checkpoint", time: "3 hr ago" },
  { id: "a6", who: "Ops Team", action: "created trip", target: "TRP-2601-122", time: "5 hr ago" },
];

export const upcomingMaintenance = maintenance.filter((m) => m.status !== "completed").slice(0, 4);

export const licenseAlerts = drivers
  .filter((d) => new Date(d.licenseExpiry) < new Date("2027-01-01"))
  .slice(0, 4);