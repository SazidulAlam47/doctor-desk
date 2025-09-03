# Doctor Desk — Frontend

A modern, responsive appointment management system built with Next.js, TypeScript, Tailwind CSS, RTK Query, and Zod.

## Live Demo

Live Demo: https://doctordesk.vercel.app

## Overview

Doctor Desk is a frontend implementation of a Doctor Appointment Management System. Patients can browse doctors, filter by specialization, and book appointments. Doctors can manage and update appointment statuses. Authentication supports both Doctor and Patient roles.

This project was built against the public API:
`https://appointment-manager-node.onrender.com/api/v1`

## Key Features

### Authentication & Registration

- Login with role selection (Doctor / Patient)
- Patient & Doctor registration tabs
- Zod-powered real-time validation
- Token stored in `localStorage` (key: `token`)

### Patient Experience

- Doctor directory with:
    - Search by name
    - Filter by specialization
    - Pagination
    - Book Appointment modal (date selection)
- Manage My Appointments (`/patient/appointments`):
    - Status filter (PENDING / COMPLETED / CANCELLED)
    - Cancel pending appointments

### Doctor Experience

- View appointments with:
    - Date filter
    - Status filter
    - Pagination
- Update status to COMPLETED or CANCELLED (reflected in real time via cache invalidation)

### UI/UX

- Responsive (mobile-first)
- Tailwind CSS utility-first styling
- Reusable form components (`DForm`, `DInput`, `DSelect`, `DFormError`)
- Accessible buttons, forms, feedback
- Toast notifications via `sonner`

### State & Data Layer

- Redux Toolkit + RTK Query for API calls, caching & invalidation
- Axios instance with request/response interceptors
- Tag-based cache invalidation (`doctor`, `appointment`, `specialization`, `me`)
- Centralized API modules under `src/redux/api`

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Redux Toolkit + RTK Query
- React Hook Form + Zod
- Axios

## Authentication Flow

1. User logs in via `/login` providing `email`, `password`, and `role` (DOCTOR | PATIENT).
2. API returns `{ user, token }`.
3. Token is stored in `localStorage` under `token` (`authKey`).
4. Axios interceptor attaches `Authorization: Bearer <token>` to all requests.
5. Logout (future improvement) would simply remove the token.

## API Integration

Implemented via RTK Query + a custom Axios base query (`axiosBaseQuery.ts`).

## Quick Start

Prerequisites:

- Node.js >= 18
- pnpm (recommended) or npm

Install dependencies:

```bash
pnpm install
```

Run development server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
pnpm start
```

## Environment

Create a `.env.local` file at the project root with at least:

```
NEXT_PUBLIC_API_URL=<your API base URL>
```

The frontend reads only public environment variables; any backend/service is expected to be provided separately.

## Project Structure (high level)

```
src/
    app/         # Next.js routes and pages
    components/  # Reusable UI and form building blocks
    redux/       # Store and RTK Query API slices
    schemas/     # Zod validation schemas
    utils/       # Helpers (jwt, localStorage, etc.)
    providers/   # App providers (Redux, Theme, etc.)
```

## Notes

- This repository is frontend-focused. It does not include a backend implementation.
- To run the app end-to-end, point `NEXT_PUBLIC_API_URL` to a compatible API.
- Routes and components are organized under `src/app` and `src/components`.

## Scripts

- `pnpm dev` — start dev server
- `pnpm build` — create production build
- `pnpm start` — run production server
- `pnpm lint` — run linters
- `pnpm format` — format code
