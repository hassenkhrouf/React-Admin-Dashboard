## React Admin Dashboard

A modern, responsive admin dashboard built with **React**, **Vite**, and **Material UI (MUI)**. It includes reusable layout components, multiple data-driven pages, charts, calendar, notifications, and a basic profile experience suitable as a starting point for real admin panels.

### Features

- **Theming & layout**
  - Light/dark mode toggle stored in `localStorage`.
  - Persistent sidebar with collapsible behavior and active-route highlighting.
  - Top app bar with global search, theme toggle, notifications, settings, and profile entry points.

- **Core pages**
  - **Dashboard**: KPI cards and chart sections laid out in three responsive rows.
  - **Manage Team**: Team members table with role and access level (using MUI Data Grid).
  - **Contacts**: Contacts table with reusable column/data configuration.
  - **Invoices**: Invoices/billing table with status and amount columns.
  - **Create User Form**: Validated user creation form built with `react-hook-form` (first/last name, email, contact, address, role) plus success snackbar.
  - **Calendar**: FullCalendar integration with event utilities and custom styles.
  - **FAQ**: Frequently asked questions page using MUI accordions.
  - **Charts**: Bar, pie, line, and geography charts using the Nivo charting library.
  - **Notifications**: Notifications page listing recent notifications (currently mock data, easy to replace with real API data).
  - **Profile**: Simple profile view showing avatar, name, role, email, and basic account actions.
  - **404 / Not Found**: Fallback route for unknown paths.

- **Routing**
  - Client-side routing powered by `react-router-dom` (`createBrowserRouter` + nested routes in `App.jsx`).
  - Sidebar navigation and top app bar icons are wired into the router (e.g. notifications bell → `/notifications`, profile icon → `/profile`).

### Tech Stack

- **Frontend**: React 19 + Vite
- **UI library**: MUI (`@mui/material`, `@mui/icons-material`, `@mui/x-data-grid`)
- **Charts**: `@nivo/bar`, `@nivo/line`, `@nivo/pie`, `@nivo/geo`
- **Routing**: `react-router` / `react-router-dom`
- **Forms**: `react-hook-form`
- **Calendar**: `@fullcalendar/react` with `daygrid`, `timegrid`, and `interaction`
- **Tooling**: ESLint 9, Vite dev server and build

### Getting Started

#### Prerequisites

- Node.js (LTS version recommended)
- npm or yarn

#### Installation

```bash
npm install
```

#### Development

```bash
npm run dev
```

The app will start on the Vite dev server (by default `http://localhost:5173`).

#### Build

```bash
npm run build
```

#### Preview production build

```bash
npm run preview
```

### Project Structure (key files)

- **`src/main.jsx`**: Entry point; sets up `RouterProvider` and the route tree.
- **`src/App.jsx`**: Shell layout with MUI theme provider, app bar, sidebar, and main content (`Outlet`).
- **`src/theme.jsx`**: Central theme tokens getter (`getDesignTokens`) with light/dark mode support.
- **`src/components/CustomAppBar.jsx`**: Top bar with search, theme toggle, notifications and profile navigation.
- **`src/components/SideBar.jsx`**: Navigation drawer with avatar, role label, and grouped navigation items.
- **`src/components/Header.jsx`**: Reusable page header for titles and subtitles.
- **`src/pages/dashboard/*`**: Dashboard rows, stats cards, and data configuration.
- **`src/pages/team`, `src/pages/contacts`, `src/pages/invoices`**: Table-based management pages with data/config files.
- **`src/pages/form/Form.jsx`**: User creation form with validation and snackbar success feedback.
- **`src/pages/calendar/*`**: Calendar view and event utilities.
- **`src/pages/barChart`, `src/pages/pieChart`, `src/pages/lineChart`, `src/pages/geography`**: Nivo chart pages and supporting data.
- **`src/pages/notifications/Notifications.jsx`**: Notifications list page.
- **`src/pages/profile/Profile.jsx`**: Profile overview page.
- **`src/pages/notFound/NotFound.jsx`**: 404 fallback page and styles.

### Customization Ideas

- Replace mock data in tables, charts, notifications, and profile with data from your API.
- Extend `getDesignTokens` and MUI theme to add brand colors and typography.
- Guard certain routes (e.g. team management, invoices) behind authentication and role-based access.
- Connect the "Edit profile" and "Log out" buttons to your real auth flow.

This project is intended as a clean starting point for building production-ready admin dashboards. Adjust structure, styling, and data sources to match your product needs.
