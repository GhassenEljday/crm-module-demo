# CRM Module — Ghassen Eljday

A mini CRM for internal sales team management. Built with NestJS, Next.js 15, Prisma, and PostgreSQL.

## Stack

- **Backend:** NestJS + Prisma + PostgreSQL
- **Frontend:** Next.js 15 App Router + TypeScript + Tailwind CSS

## Getting started

### Prerequisites
- Node.js 18+
- Docker Desktop

### 1. Clone the repo

git clone https://github.com/yourusername/crm-module-demo-ghassen.git
cd crm-module-demo-ghassen

### 2. Start the database

docker compose up -d

### 3. Setup the backend

cd crm-backend
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run start:dev

### 4. Setup the frontend

cd ../crm-frontend
npm install
cp .env.example .env.local
npm run dev

### 5. Open the app

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## Features

- Manage clients (companies and individuals)
- Track opportunities through a sales pipeline
- Visual flags for overdue and stagnant deals
- Pipeline dashboard with win rate and stage breakdown
- Filters, pagination, and full CRUD

## Project structure

crm-module-demo-ghassen/
  crm-backend/     — NestJS API
  crm-frontend/    — Next.js app
  docker-compose.yml
  DECISIONS.md
  README.md