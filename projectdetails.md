# TransitOps - Smart Transport Operations Platform

## Project Context

TransitOps is an enterprise-grade Transport Operations Management System developed for logistics and transportation companies to manage their day-to-day fleet operations from a centralized platform.

The purpose of this application is to replace spreadsheets, notebooks, manual registers, and disconnected software with one integrated system that manages vehicles, drivers, trips, maintenance, fuel consumption, expenses, and operational reporting.

The frontend of this application has already been designed and implemented. Your responsibility is to understand the business domain, implement the backend architecture, business logic, APIs, database, validations, and integrate everything with the existing frontend.

Do not redesign the frontend.

Focus entirely on implementing a scalable backend with clean architecture and proper business workflows.

--------------------------------------------------------

## Business Problem

A logistics company owns multiple vehicles and employs multiple drivers.

Every day, transportation requests arrive from customers.

The company must assign an available vehicle and an available driver to each delivery while ensuring that operational rules are followed.

Without a centralized system, companies face problems such as:

• Double booking the same vehicle.
• Assigning drivers with expired licenses.
• Dispatching vehicles currently under maintenance.
• Poor maintenance tracking.
• Inaccurate fuel and expense tracking.
• Lack of operational visibility.
• No centralized reporting.
• Poor fleet utilization.

TransitOps solves these problems through workflow automation and business rule enforcement.

--------------------------------------------------------

## Overall Business Workflow

The complete workflow of the application is as follows.

1. The administrator creates users and assigns system roles.

2. The Fleet Manager registers all company vehicles.

3. The Safety Officer registers all company drivers.

4. The Dispatcher receives a transportation request.

5. The Dispatcher creates a new trip.

6. The system displays only available vehicles.

7. The system displays only available drivers.

8. The Dispatcher selects a vehicle and driver.

9. Before dispatching, the system validates:

- Vehicle availability
- Driver availability
- Driver license validity
- Vehicle capacity
- Vehicle maintenance status

10. If all validations pass, the trip is dispatched.

11. Dispatching automatically changes:

Vehicle Status

Available

↓

On Trip

Driver Status

Available

↓

On Trip

12. During the trip the vehicle cannot be assigned to another trip.

13. During the trip the driver cannot be assigned to another trip.

14. When the delivery is completed, the dispatcher completes the trip.

15. Completing the trip automatically changes:

Vehicle Status

On Trip

↓

Available

Driver Status

On Trip

↓

Available

16. After completion, fuel usage and operational expenses are recorded.

17. If maintenance is required, the Fleet Manager schedules maintenance.

18. While maintenance is active, the vehicle becomes unavailable for dispatch.

19. After maintenance is completed, the vehicle becomes available again.

20. Reports and analytics are updated automatically.

--------------------------------------------------------

## User Roles

The application follows Role-Based Access Control.

Each department performs different responsibilities.

### Admin

Admin manages the complete platform.

Responsibilities

• Manage users
• Assign roles
• Manage permissions
• View every module
• Configure the system
• Access all reports
• Monitor complete operations

Admin has unrestricted access.

--------------------------------------------------------

### Fleet Manager

Responsible only for fleet assets.

Responsibilities

• Register vehicles
• Update vehicle information
• Retire vehicles
• Upload vehicle documents
• Track vehicle history
• Schedule maintenance
• Complete maintenance
• Monitor fleet utilization

Fleet Managers cannot dispatch trips or manage financial information.

--------------------------------------------------------

### Dispatcher

Responsible for transport operations.

Responsibilities

• Create trips
• Assign vehicles
• Assign drivers
• Dispatch trips
• Complete trips
• Cancel trips
• Monitor active deliveries

Dispatcher cannot modify vehicle or driver master records.

--------------------------------------------------------

### Safety Officer

Responsible for driver compliance.

Responsibilities

• Register drivers
• Update driver information
• Verify driving licenses
• Suspend drivers
• Activate suspended drivers
• Monitor license expiry
• Track driver safety score

Safety Officer cannot dispatch trips.

--------------------------------------------------------

### Financial Analyst

Responsible for financial operations.

Responsibilities

• Record fuel logs
• Record operational expenses
• Analyze operational cost
• Calculate profitability
• Generate reports
• Export reports

Financial Analyst cannot modify fleet or dispatch trips.

--------------------------------------------------------

## Core Modules

The application consists of the following modules.

Authentication

User Management

Vehicle Management

Driver Management

Trip Management

Maintenance Management

Fuel Management

Expense Management

Reports

Analytics

Notifications

--------------------------------------------------------

## Vehicle Management

The vehicle module stores complete information about every vehicle owned by the company.

Each vehicle contains information such as:

Registration Number

Vehicle Number

Vehicle Name

Vehicle Model

Manufacturer

Vehicle Type

Fuel Type

Maximum Load Capacity

Current Odometer

Purchase Date

Acquisition Cost

Insurance Expiry

Fitness Expiry

Pollution Expiry

Current Status

Documents

Vehicle statuses

Available

On Trip

Maintenance

Retired

Every vehicle maintains its own history including

Trips

Maintenance

Fuel

Expenses

--------------------------------------------------------

## Driver Management

The driver module stores all company drivers.

Each driver contains

Personal Information

License Information

Experience

Safety Score

Emergency Contact

Documents

Driver statuses

Available

On Trip

Off Duty

Suspended

Each driver maintains complete trip history.

--------------------------------------------------------

## Trip Management

Trip Management is the heart of the application.

A trip represents one transportation request.

Each trip contains

Trip Number

Source

Destination

Vehicle

Driver

Cargo Details

Cargo Weight

Distance

Estimated Revenue

Fuel Consumed

Trip Cost

Operational Cost

Profit

Status

Trip lifecycle

Draft

↓

Dispatched

↓

In Progress

↓

Completed

or

Cancelled

--------------------------------------------------------

## Maintenance

Vehicles require periodic servicing.

Each maintenance record contains

Vehicle

Maintenance Type

Description

Workshop

Mechanic

Cost

Start Date

End Date

Status

When maintenance begins

Vehicle automatically becomes

Maintenance

When maintenance ends

Vehicle automatically becomes

Available

--------------------------------------------------------

## Fuel Management

Fuel logs record fuel usage.

Each fuel log contains

Vehicle

Trip

Driver

Fuel Quantity

Fuel Price

Total Cost

Fuel Station

Current Odometer

Date

Fuel statistics should be calculated automatically.

--------------------------------------------------------

## Expense Management

The system tracks operational expenses.

Expense Categories

Fuel

Maintenance

Insurance

Repair

Parking

Toll

Salary

Other

Operational cost should be calculated automatically.

--------------------------------------------------------

## Business Rules

The backend must enforce the following business rules.

Vehicle Registration Number must be unique.

Vehicle Number must be unique.

Driver License Number must be unique.

Driver License must not be expired.

Suspended drivers cannot receive trips.

Retired vehicles cannot receive trips.

Vehicles under maintenance cannot receive trips.

Cargo weight cannot exceed vehicle capacity.

A vehicle cannot have multiple active trips.

A driver cannot have multiple active trips.

Dispatching a trip automatically changes

Vehicle Status

Available → On Trip

Driver Status

Available → On Trip

Completing a trip automatically changes

Vehicle Status

On Trip → Available

Driver Status

On Trip → Available

Cancelling a dispatched trip restores both vehicle and driver to Available.

Maintenance automatically changes vehicle status.

Reports and analytics should always reflect the latest operational data.

--------------------------------------------------------

## Database Entities

Design a normalized PostgreSQL database.

Core entities include

Users

Roles

Permissions

Vehicles

Drivers

Trips

Maintenance

FuelLogs

Expenses

Notifications

AuditLogs

VehicleDocuments

DriverDocuments

RefreshTokens

Maintain proper relationships using foreign keys.

Use UUIDs as primary keys.

Implement timestamps.

Support soft delete wherever appropriate.

--------------------------------------------------------

## Backend Architecture

Follow enterprise architecture.

Use Node.js, Express.js, PostgreSQL and Prisma ORM.

Implement

Controllers

Services

Repositories

Routes

Middlewares

Validation Layer

Authentication Layer

Authorization Layer

Error Handling

Logging

Business Logic Layer

Keep controllers thin.

Business logic must remain inside services.

Use reusable utility functions.

Implement clean and maintainable code.

--------------------------------------------------------

## Goal

The objective is to build a scalable enterprise backend that integrates seamlessly with the existing frontend.

The system should automate transport operations, enforce business rules, maintain data consistency, provide secure role-based access, and serve as a production-ready transport management platform.