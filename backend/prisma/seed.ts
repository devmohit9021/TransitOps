import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Seed users
  const hashedPwd = await bcrypt.hash('password123', 12);

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'fleet@transitops.com' },
      update: {},
      create: { name: 'Bob Fleet', email: 'fleet@transitops.com', password: hashedPwd, role: 'FLEET_MANAGER' },
    }),
    prisma.user.upsert({
      where: { email: 'dispatch@transitops.com' },
      update: {},
      create: { name: 'Charlie Dispatch', email: 'dispatch@transitops.com', password: hashedPwd, role: 'DISPATCHER' },
    }),
    prisma.user.upsert({
      where: { email: 'safety@transitops.com' },
      update: {},
      create: { name: 'Diana Safety', email: 'safety@transitops.com', password: hashedPwd, role: 'SAFETY_OFFICER' },
    }),
    prisma.user.upsert({
      where: { email: 'finance@transitops.com' },
      update: {},
      create: { name: 'Eve Finance', email: 'finance@transitops.com', password: hashedPwd, role: 'FINANCIAL_ANALYST' },
    }),
  ]);

  console.log(`✅ Created ${users.length} users`);

  // Seed vehicles
  const vehicles = await Promise.all([
    prisma.vehicle.upsert({ where: { registrationNo: 'MH-01-AB-1234' }, update: {}, create: { registrationNo: 'MH-01-AB-1234', vehicleNo: 'V001', name: 'Tata Ace', model: 'Ace', manufacturer: 'Tata', type: 'MINI_TRUCK', maxCapacity: 750, acquisitionCost: 850000, status: 'AVAILABLE' } }),
    prisma.vehicle.upsert({ where: { registrationNo: 'MH-02-CD-5678' }, update: {}, create: { registrationNo: 'MH-02-CD-5678', vehicleNo: 'V002', name: 'Ashok Leyland Dost', model: 'Dost', manufacturer: 'Ashok Leyland', type: 'MINI_TRUCK', maxCapacity: 1500, acquisitionCost: 1200000, status: 'AVAILABLE' } }),
    prisma.vehicle.upsert({ where: { registrationNo: 'MH-03-EF-9012' }, update: {}, create: { registrationNo: 'MH-03-EF-9012', vehicleNo: 'V003', name: 'Mahindra Bolero', model: 'Bolero Pik-up', manufacturer: 'Mahindra', type: 'PICKUP', maxCapacity: 1000, acquisitionCost: 950000, status: 'AVAILABLE' } }),
  ]);

  console.log(`✅ Created ${vehicles.length} vehicles`);

  // Seed drivers
  const drivers = await Promise.all([
    prisma.driver.upsert({ where: { licenseNo: 'MH0120230001234' }, update: {}, create: { name: 'Rajesh Kumar', phone: '9876543210', licenseNo: 'MH0120230001234', licenseCategory: 'LMV', licenseExpiry: new Date('2026-12-31'), safetyScore: 95, status: 'AVAILABLE' } }),
    prisma.driver.upsert({ where: { licenseNo: 'MH0120220005678' }, update: {}, create: { name: 'Suresh Patil', phone: '9765432109', licenseNo: 'MH0120220005678', licenseCategory: 'HMV', licenseExpiry: new Date('2025-06-30'), safetyScore: 88, status: 'AVAILABLE' } }),
    prisma.driver.upsert({ where: { licenseNo: 'MH0120210009012' }, update: {}, create: { name: 'Amit Singh', phone: '9654321098', licenseNo: 'MH0120210009012', licenseCategory: 'TRANS', licenseExpiry: new Date('2025-03-15'), safetyScore: 72, status: 'AVAILABLE' } }),
  ]);

  console.log(`✅ Created ${drivers.length} drivers`);

  // Seed some Trips
  const trips = await Promise.all([
    prisma.trip.create({
      data: {
        tripNumber: 'TRP-001',
        source: 'Mumbai',
        destination: 'Pune',
        vehicleId: vehicles[0].id,
        driverId: drivers[0].id,
        cargoWeight: 500,
        plannedDistance: 150,
        estimatedRevenue: 15000,
        status: 'COMPLETED',
        actualDistance: 155,
        actualRevenue: 15500,
        fuelConsumed: 25,
        createdBy: users[1].id,
      }
    }),
    prisma.trip.create({
      data: {
        tripNumber: 'TRP-002',
        source: 'Pune',
        destination: 'Bangalore',
        vehicleId: vehicles[1].id,
        driverId: drivers[1].id,
        cargoWeight: 1200,
        plannedDistance: 840,
        estimatedRevenue: 45000,
        status: 'DISPATCHED',
        createdBy: users[1].id,
      }
    })
  ]);
  console.log(`✅ Created 2 trips`);

  // Seed Maintenance
  await prisma.maintenance.create({
    data: {
      vehicleId: vehicles[2].id,
      type: 'Routine Service',
      workshop: 'Tata Motors Workshop',
      cost: 5000,
      startDate: new Date(),
      status: 'SCHEDULED'
    }
  });
  console.log(`✅ Created 1 maintenance record`);

  // Seed Fuel
  await prisma.fuelLog.create({
    data: {
      vehicleId: vehicles[0].id,
      tripId: trips[0].id,
      driverId: drivers[0].id,
      recordedBy: users[3].id,
      liters: 45,
      pricePerLiter: 90,
      totalCost: 4050,
      station: 'Indian Oil, Mumbai Highway'
    }
  });
  console.log(`✅ Created 1 fuel log`);

  // Seed Expenses
  await prisma.expense.create({
    data: {
      category: 'FUEL',
      amount: 4050,
      description: 'Fuel for TRP-001',
      recordedBy: users[3].id,
      tripId: trips[0].id,
      vehicleId: vehicles[0].id,
    }
  });
  await prisma.expense.create({
    data: {
      category: 'TOLL',
      amount: 850,
      description: 'Pune Expressway Toll',
      recordedBy: users[3].id,
      tripId: trips[0].id,
    }
  });
  console.log(`✅ Created 2 expense records`);

  console.log('\n🎉 Seeding complete!');
  console.log('\n📋 Test Credentials:');
  console.log('  Fleet Manager:      fleet@transitops.com / password123');
  console.log('  Dispatcher:         dispatch@transitops.com / password123');
  console.log('  Safety Officer:     safety@transitops.com / password123');
  console.log('  Financial Analyst:  finance@transitops.com / password123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
