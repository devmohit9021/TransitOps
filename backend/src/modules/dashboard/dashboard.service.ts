import prisma from '../../config/database';

export const getKPIs = async () => {
  const [
    totalVehicles, availableVehicles, onTripVehicles, inShopVehicles, retiredVehicles,
    totalDrivers, availableDrivers, suspendedDrivers,
    activeTrips, completedTripsToday, pendingTrips,
    fuelStats, expenseStats, maintenanceStats,
  ] = await Promise.all([
    prisma.vehicle.count({ where: { deletedAt: null } }),
    prisma.vehicle.count({ where: { status: 'AVAILABLE', deletedAt: null } }),
    prisma.vehicle.count({ where: { status: 'ON_TRIP', deletedAt: null } }),
    prisma.vehicle.count({ where: { status: 'IN_SHOP', deletedAt: null } }),
    prisma.vehicle.count({ where: { status: 'RETIRED', deletedAt: null } }),
    prisma.driver.count({ where: { deletedAt: null } }),
    prisma.driver.count({ where: { status: 'AVAILABLE', deletedAt: null } }),
    prisma.driver.count({ where: { status: 'SUSPENDED', deletedAt: null } }),
    prisma.trip.count({ where: { status: { in: ['DISPATCHED', 'IN_PROGRESS'] } } }),
    prisma.trip.count({
      where: {
        status: 'COMPLETED',
        completedAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) },
      },
    }),
    prisma.trip.count({ where: { status: 'DRAFT' } }),
    prisma.fuelLog.aggregate({ _sum: { totalCost: true, liters: true } }),
    prisma.expense.aggregate({ _sum: { amount: true } }),
    prisma.maintenance.aggregate({ where: { status: { in: ['SCHEDULED', 'IN_PROGRESS'] } }, _sum: { cost: true }, _count: true }),
  ]);

  const fleetUtilization = totalVehicles > 0
    ? Math.round(((onTripVehicles + inShopVehicles) / totalVehicles) * 100)
    : 0;

  return {
    fleet: { total: totalVehicles, available: availableVehicles, onTrip: onTripVehicles, inShop: inShopVehicles, retired: retiredVehicles, utilization: fleetUtilization },
    drivers: { total: totalDrivers, available: availableDrivers, suspended: suspendedDrivers, onTrip: totalDrivers - availableDrivers - suspendedDrivers },
    trips: { active: activeTrips, completedToday: completedTripsToday, pending: pendingTrips },
    finance: {
      totalFuelCost: fuelStats._sum.totalCost || 0,
      totalFuelLiters: fuelStats._sum.liters || 0,
      totalExpenses: expenseStats._sum.amount || 0,
      activeMaintenanceCost: maintenanceStats._sum.cost || 0,
      activeMaintenanceCount: maintenanceStats._count,
    },
  };
};

export const getRevenueOverview = async () => {
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    return { year: d.getFullYear(), month: d.getMonth() + 1 };
  }).reverse();

  const data = await Promise.all(
    months.map(async ({ year, month }) => {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      const [revenue, expenses] = await Promise.all([
        prisma.trip.aggregate({ where: { status: 'COMPLETED', completedAt: { gte: start, lte: end } }, _sum: { actualRevenue: true } }),
        prisma.expense.aggregate({ where: { date: { gte: start, lte: end } }, _sum: { amount: true } }),
      ]);
      return {
        month: start.toLocaleString('default', { month: 'short' }),
        revenue: revenue._sum.actualRevenue || 0,
        cost: expenses._sum.amount || 0,
      };
    })
  );
  return data;
};

export const getAnalytics = async () => {
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    return { year: d.getFullYear(), month: d.getMonth() + 1 };
  }).reverse();

  // 1. Fuel vs Maintenance & Monthly Trips & Profit
  const monthlyStats = await Promise.all(
    months.map(async ({ year, month }) => {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      const [fuel, maint, tripsCount, tripsRev, allExp] = await Promise.all([
        prisma.expense.aggregate({ where: { category: 'FUEL', date: { gte: start, lte: end } }, _sum: { amount: true } }),
        prisma.expense.aggregate({ where: { category: 'MAINTENANCE', date: { gte: start, lte: end } }, _sum: { amount: true } }),
        prisma.trip.count({ where: { createdAt: { gte: start, lte: end } } }),
        prisma.trip.aggregate({ where: { status: 'COMPLETED', completedAt: { gte: start, lte: end } }, _sum: { actualRevenue: true } }),
        prisma.expense.aggregate({ where: { date: { gte: start, lte: end } }, _sum: { amount: true } }),
      ]);
      
      const fuelCost = fuel._sum.amount || 0;
      const maintCost = maint._sum.amount || 0;
      const totalOpex = fuelCost + maintCost;
      
      const revenue = tripsRev._sum.actualRevenue || 0;
      const cost = allExp._sum.amount || 0;
      const profitVal = (revenue - cost) / 10000000; // in Crores

      return {
        m: start.toLocaleString('default', { month: 'short' }),
        fuel: totalOpex > 0 ? Math.round((fuelCost / totalOpex) * 100) : 0,
        maint: totalOpex > 0 ? Math.round((maintCost / totalOpex) * 100) : 0,
        trips: tripsCount,
        p: Number(profitVal.toFixed(2)),
      };
    })
  );

  const fuelVsMaint = monthlyStats.map(s => ({ m: s.m, fuel: s.fuel, maint: s.maint }));
  const monthlyTrips = monthlyStats.map(s => ({ month: s.m, trips: s.trips }));
  const profit = monthlyStats.map(s => ({ m: s.m, p: s.p }));

  // 2. Driver Performance (Top 5)
  const topDrivers = await prisma.driver.findMany({
    where: { deletedAt: null },
    orderBy: { safetyScore: 'desc' },
    take: 5,
    select: { name: true, safetyScore: true }
  });
  const driverPerf = topDrivers.map(d => ({ name: d.name.split(' ')[0], score: d.safetyScore }));

  // 3. Trip Completion Rate (Last 6 weeks)
  const weeks = Array.from({ length: 6 }, (_, i) => {
    const end = new Date();
    end.setDate(end.getDate() - (i * 7));
    const start = new Date(end);
    start.setDate(start.getDate() - 7);
    return { start, end, label: `W${6 - i}` };
  }).reverse();

  const completion = await Promise.all(
    weeks.map(async ({ start, end, label }) => {
      const [total, completed] = await Promise.all([
        prisma.trip.count({ where: { createdAt: { gte: start, lte: end } } }),
        prisma.trip.count({ where: { status: 'COMPLETED', completedAt: { gte: start, lte: end } } })
      ]);
      const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { w: label, rate };
    })
  );

  return { fuelVsMaint, monthlyTrips, driverPerf, completion, profit };
};
