# University Resource Booking System — Frontend Implementation Plan

A modern, production-grade React SPA for Jahangirnagar University to manage resource bookings (computer labs, seminar libraries, projectors) with a polished dashboard UI.

## Proposed Changes

### 1. Project Scaffold

Initialize a Vite + React project with the following dependencies:
- **react-router-dom** — Client-side routing
- **axios** — HTTP client with centralized config
- **react-hot-toast** — Lightweight toast notifications
- **@phosphor-icons/react** — Modern icon set
- **tailwindcss v4** — Utility-first CSS (user-requested)

#### Folder Structure
```
src/
├── components/          # Reusable UI primitives
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Input.jsx
│   ├── Loader.jsx
│   ├── Modal.jsx
│   ├── Toast.jsx        # Toast config wrapper
│   ├── ErrorBoundary.jsx
│   └── Navbar.jsx
├── features/
│   ├── resources/
│   │   ├── ResourceCard.jsx
│   │   ├── ResourceList.jsx
│   │   └── ResourceSearch.jsx
│   └── bookings/
│       ├── BookingForm.jsx
│       ├── BookingTable.jsx
│       └── BookingRow.jsx
├── pages/
│   ├── DashboardPage.jsx
│   ├── BookingsPage.jsx
│   └── NotFoundPage.jsx
├── services/
│   └── api.js           # Axios instance + endpoint functions
├── hooks/
│   ├── useResources.js
│   ├── useBookings.js
│   └── useDebounce.js
├── context/
│   ├── BookingContext.jsx
│   └── ThemeContext.jsx
├── utils/
│   ├── constants.js
│   └── validators.js
├── routes/
│   └── AppRouter.jsx
├── App.jsx
├── main.jsx
└── index.css            # Tailwind directives + design tokens
```

---

### 2. Design System & Theming

- **Dark mode** as default with light mode toggle (stored in localStorage)
- Color palette: Deep navy/slate dark theme with vibrant blue-violet accents
- Glassmorphism cards with subtle backdrop-blur
- Smooth transitions on all interactive elements (150–200ms)
- Google Font: **Inter** for clean, modern typography
- Responsive breakpoints: mobile-first (sm/md/lg/xl)

---

### 3. Core Features

#### Resource Dashboard (`/`)
- Fetches `GET /api/resources` via `useResources` custom hook
- Displays resources in a responsive CSS grid of glassmorphic cards
- Each card: name, type badge, capacity indicator, "Book Now" button
- Search/filter bar with debounced input (filters by name/type)
- Loading skeleton placeholders during fetch
- Clicking "Book Now" opens a reusable **Modal** with `BookingForm`

#### Booking Form (Modal)
- Fields: `requested_by` (text), `booking_date` (date picker)
- Inline validation: required fields, no past dates
- Loading spinner on submit button during `POST /api/bookings`
- On success: toast notification, form reset, modal close, UI update via context
- On error: toast with error message

#### Schedule Viewer (`/bookings`)
- Fetches `GET /api/bookings` via `useBookings` custom hook
- Clean data table with columns: Requested By, Resource Name, Date, Actions
- Cancel button per row → `DELETE /api/bookings/:id`
- **Optimistic update**: remove row immediately, rollback on error
- Empty state illustration when no bookings exist

---

### 4. State Management

- **BookingContext**: holds bookings array + CRUD actions (add, remove, set)
- Resources are fetched per-page (no global state needed — they're read-only)
- Theme state in **ThemeContext** with localStorage persistence

---

### 5. API Service Layer (`services/api.js`)

- Centralized Axios instance with configurable `BASE_URL` (env variable)
- Request/response interceptors for error handling
- Named exports: `fetchResources()`, `fetchBookings()`, `createBooking(data)`, `cancelBooking(id)`

---

### 6. Error Handling

- **ErrorBoundary** component wrapping the app for render crashes
- Axios interceptor for global API error handling
- Toast notifications for all user-facing errors
- Fallback UI for network failures

---

### 7. Performance

- `useMemo` for filtered/searched resource lists
- `useCallback` for event handlers passed to child components
- `useDebounce` hook for search input (300ms delay)
- React.memo on pure presentational components (ResourceCard, BookingRow)

---

## Verification Plan

### Automated Tests
- Start dev server with `npm run dev` and verify it compiles without errors

### Manual Verification (Browser)
- Navigate to Dashboard → verify resource cards render with mock/API data
- Open booking modal → validate form validation works
- Submit booking → verify toast + UI update
- Navigate to Bookings page → verify table renders
- Cancel a booking → verify optimistic removal
- Toggle dark/light mode → verify theme switches
- Resize browser → verify responsive layout
- Test on mobile viewport

> [!NOTE]
> The backend API endpoints (`/api/resources`, `/api/bookings`) must be running for full integration. The frontend will be built to work with any REST API conforming to the described endpoints. I'll configure the base URL via environment variable so it's easy to point at any backend.
