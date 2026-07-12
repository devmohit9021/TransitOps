# TransitOps - Fleet Suite v2.6

TransitOps is a comprehensive, modern web application for fleet management, designed to streamline operations, maintenance, reporting, and dispatch for logistics and transport businesses. 

## Features

- **Role-Based Access Control (RBAC):** Tailored dashboards and permissions for Fleet Managers, Dispatchers, Safety Officers, and Financial Analysts.
- **Interactive Dashboards & Analytics:** Real-time metrics utilizing Recharts for visualizing expenses, fuel usage, and fleet utilization.
- **Trip Management:** Complete lifecycle tracking for trips (scheduling, dispatching, and completion).
- **Maintenance Tracking:** Log and schedule vehicle maintenance to prevent downtime.
- **Extensive Reporting:** Dynamically generate, view, export (CSV), and print (PDF) business reports covering vehicles, drivers, expenses, and profit margins.
- **Asset Management:** Maintain comprehensive databases of your vehicles and drivers.

## Tech Stack

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Routing:** TanStack Router (File-based routing)
- **State Management:** TanStack React Query
- **Styling:** Tailwind CSS & Radix UI (shadcn/ui)
- **Charts:** Recharts

### Backend
- **Framework:** Node.js with Express
- **Language:** TypeScript
- **Database ORM:** Prisma
- **Authentication:** JSON Web Tokens (JWT) & bcrypt

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL 

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file (see `.env.example` if available, typically requires `DATABASE_URL` and `JWT_SECRET`).
4. Apply the database schema and seed dummy data:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend will typically run on http://localhost:3000.*

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will typically run on http://localhost:8080.*

## Usage & Demo Credentials

When running the application locally, you can use the predefined demo credentials to test different roles:

- **Fleet Manager:** `fleet@transitops.com` / `password123`
- **Dispatcher:** `dispatch@transitops.com` / `password123`
- **Safety Officer:** `safety@transitops.com` / `password123`
- **Financial Analyst:** `finance@transitops.com` / `password123`

## License
MIT License. See `LICENSE` for details.
