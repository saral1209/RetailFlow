RetailFlow – Smart Retail Inventory System

🚀 Project Overview

RetailFlow is a smart, automated retail inventory system designed for multiple stores. It demonstrates backend + database + event-driven architecture + automation + analytics + frontend dashboard, simulating enterprise-scale retail operations.

What RetailFlow Does
RetailFlow is a smart retail inventory system designed to simulate multiple stores and products. It tracks stock levels in real-time, updates inventory automatically when sales occur, and triggers auto-replenishment alerts when stock drops below a threshold (e.g., 10 units). The system uses a Node.js + TypeScript backend with PostgreSQL as the source of truth, an EventEmitter to simulate real-time sales events, and a Replenishment Engine to automate stock management. Additionally, it provides a React + Tailwind dashboard that visualizes inventory, low-stock alerts, and analytics such as top-selling products and stores with the most low-stock items.

Why It’s Useful
RetailFlow demonstrates how a real-world retail chain manages inventory efficiently. By automating stock updates and alerting managers when items run low, it reduces the risk of out-of-stock situations, which can hurt sales. The project also showcases enterprise-level thinking through multi-store simulations, event-driven architecture, and analytics dashboards. For companies like TJX, it proves your ability to handle backend logic, database design, automation, and data visualization — all crucial for a full-stack IT Engineer working in a retail environment.

Key Features:
1. Tracks inventory for multiple products across multiple stores
2. Updates inventory automatically when sales occur
3. Triggers auto-replenishment alerts if stock drops below a threshold (<10 units)
4. Simulates real-time sales events from multiple stores
5. Provides a React + Tailwind dashboard to visualize inventory and low-stock alerts
6. Analytics shows top-selling products and stores with most low-stock items
7. Unit tests for backend logic and automation
8. Enterprise simulation with 5–10 stores and 20–30 products


🛠 Tech Stack

Layer	Technology	Purpose

Backend  : 	Node.js + TypeScript + Express	Robust API and inventory logic
Database	: PostgreSQL	Source-of-truth for stores, products, inventory
Event Stream	: Node.js EventEmitter	Simulate real-time sales events
Automation	: Node.js Consumer	Auto-replenishment engine triggers alerts/logs
Frontend :	React + Tailwind	Dashboard displaying inventory & low-stock alerts
Analytics :	Backend queries + React charts	Shows top-selling products, low-stock trends
Testing	Jest / Mocha	: Unit tests for APIs and automation engine
Documentation	README + Architecture Diagram	Run instructions, screenshots, architecture


Folder Structure

RetailFlow/
├── backend/
│   ├── src/
│   │   ├── index.ts           # Main Express server
│   │   ├── db.ts              # PostgreSQL connection
│   │   ├── models/inventory.ts # Inventory logic
│   │   ├── events.ts          # EventEmitter for sales simulation
│   │   └── replenishment.ts   # Auto-replenishment engine
│   └── package.json
├── frontend/
│   ├── src/
│   │   └── components/
│   │       ├── InventoryDashboard.tsx
│   │       └── Analytics.tsx
│   └── package.json
├── db/
│   ├── schema.sql
│   └── sample_data.sql
└── README.md

## ⚙ How it Works

1. Multiple stores generate simulated sales events via EventEmitter
2. Inventory Service consumes events, updates PostgreSQL DB
3. Replenishment Engine monitors stock; triggers alerts if <10
4. Frontend React dashboard fetches live inventory & analytics
5. Charts show top-selling products & stores with most low-stock
6. Unit tests validate backend & automation logic

⚙ Setup & Run (Windows)

1. PostgreSQL

1. Install PostgreSQL on Windows


2. Open psql CLI or pgAdmin


3. Create database:

CREATE DATABASE retailflow;

4. Run schema & sample data:
\c retailflow
\i 'C:\path\to\RetailFlow\db\schema.sql'
\i 'C:\path\to\RetailFlow\db\sample_data.sql'


2. Backend

cd RetailFlow/backend
npm install
npx ts-node src/index.ts

Server will run on http://localhost:5000

EventEmitter simulates sales, replenishment engine logs alerts


3. Frontend

cd RetailFlow/frontend
npm install
npm start

Open http://localhost:3000

Dashboard displays inventory + low-stock alerts

Analytics charts show top-selling products & low-stock stores



4. Testing

cd RetailFlow/backend
npm install --save-dev jest ts-jest @types/jest
npx jest

Tests cover inventory logic & replenishment engine


📊 Features

Inventory Dashboard

Displays stock per store

Highlights low-stock items (stock <10)

Refresh button to reload inventory


Analytics / Insights

Top-selling products per week (bar chart)

Stores with most low-stock items (pie chart)

Shows data-driven insights


Replenishment Engine

Automatically triggers alerts/logs if stock <10

Optional: can integrate email notifications





🖼 Architecture Diagram

┌───────────┐
│  Store(s) │  (sales events)
└─────┬─────┘
      │
      ▼
┌───────────────┐
│ Event Stream   │
│ (EventEmitter) │  ← Local simulation
└─────┬─────────┘
      │
      ▼
┌────────────────────┐
│ Inventory Service   │
│ Node.js + TypeScript│
│ PostgreSQL DB       │
└─────┬──────────────┘
      │
┌─────┴───────────┐
▼                 ▼
Replenishment Engine   Dashboard + Analytics
Auto-alert/log/email   React + Tailwind + Charts

## 🌟 Project Highlights

- Enterprise-scale simulation: 5–10 stores, 20–30 products with dynamic stock updates
- Event-driven architecture: real-time sales events using EventEmitter (Kafka-ready design)
- Automation mindset: auto-replenishment engine triggers alerts for low-stock
- Analytics & Insights: charts show trends and business-aware metrics
- Professional software practices: unit tests, clean architecture, detailed README
- Fully TypeScript-typed backend: reduces bugs, demonstrates strong coding discipline



## 🔮 Future Enhancements

- Replace EventEmitter with Kafka for fully distributed real-time simulation
- Add email/SMS notifications for low-stock alerts
- Implement user authentication for dashboard per store manager
- Add historical sales trends & predictive analytics
- Deploy full stack on cloud (Vercel/Heroku + managed Postgres)

