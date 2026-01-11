Restaurant Reservation API

A simple REST API for managing restaurants, tables, and reservations, built with Node.js, Express, and MongoDB.

Setup
npm install
npm run dev


Create a .env file in the root:

PORT=5000
MONGO_URI=mongodb://localhost:27017/restaurant-db

API Flow (High-Level)

Create a Restaurant
A restaurant is created with opening and closing times.

Add Tables to the Restaurant
Tables belong to a restaurant and have a fixed seating capacity.

Create Reservations

A customer requests a reservation with party size, date/time, and duration.

The system checks:

Operating hours

Table capacity

Time overlaps (prevents double-booking)

Peak hour rules

If a suitable table is found, the reservation is confirmed.

If no table is available, the reservation is placed on a waitlist (pending).

Reservation Lifecycle
Reservations move through statuses:

pending (waitlist)

confirmed

completed

cancelled

Modify or Cancel Reservations
Existing reservations can be updated or cancelled at any time.

Availability & Optimization

The system suggests the best-fit table based on party size.

Available time slots can be queried before booking.

API Documentation (Swagger)

Interactive API documentation is available via Swagger:

http://localhost:5000/api-docs


You can:

Explore all endpoints

View request/response schemas

Test endpoints directly from the browser

Key Features

Restaurant & table management

Reservation creation with conflict prevention

Seating optimization

Peak hour handling

Waitlist support

Reservation status tracking

Mock notification logging (email/SMS simulation)

Swagger API documentation

Tech Stack

Node.js

Express

MongoDB & Mongoose

Swagger (OpenAPI)

Jest & Supertest

Notes

This project is designed to be simple, extensible, and production-aligned, making it suitable for interviews, take-home tasks, and real-world extensions.