# Kasir Web App

A modern Point of Sale (POS) web application built with React. Designed for retail businesses with role-based access control, supporting both Cashier and Manager workflows.

---

## Features

- **Authentication** — Secure login with JWT token, persistent session via localStorage
- **Role-Based Access Control (RBAC)** — Two roles with different page access:
  - **Cashier** — Dashboard, Checkout, Reports
  - **Manager** — Dashboard, Products, Categories, Reports
- **Dashboard** — Today's revenue, transaction count, and top-selling products at a glance
- **Checkout** — Real-time product search, cart management, and transaction submission
- **Products** — View and manage product catalog
- **Categories** — Manage product categories
- **Reports** — View sales reports
- **Dark / Light Theme** — Toggle between themes, persisted across sessions
- **Protected Routes** — Unauthorized access redirects to a dedicated page

---

## Tech Stack

| Layer       | Technology                                     |
| ----------- | ---------------------------------------------- |
| Framework   | [React 19](https://react.dev)                  |
| Bundler     | [Vite 7](https://vite.dev)                     |
| Routing     | [React Router DOM v7](https://reactrouter.com) |
| Icons       | [Lucide React](https://lucide.dev)             |
| Linting     | ESLint with React Hooks & Refresh plugins      |
| HTTP Client | Native `fetch` via custom `api()` wrapper      |
| Auth        | JWT (Bearer token stored in localStorage)      |

---

## Folder Structure

```text
kasir_web_app/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Layout.jsx       # App shell with sidebar
│   │   ├── Modal.jsx        # Generic modal component
│   │   ├── ProtectedRoute.jsx  # Redirect unauthenticated users
│   │   ├── RoleRoute.jsx    # Restrict pages by user role
│   │   └── Sidebar.jsx      # Navigation sidebar
│   ├── config/
│   │   └── rbac.js          # Role-to-route mapping configuration
│   ├── context/
│   │   ├── AuthContext.jsx  # Global authentication state
│   │   └── ThemeContext.jsx # Global theme (dark/light) state
│   ├── pages/
│   │   ├── Landing.jsx      # Public landing page
│   │   ├── Login.jsx        # Login page
│   │   ├── Dashboard.jsx    # Sales overview dashboard
│   │   ├── Checkout.jsx     # POS checkout interface
│   │   ├── Products.jsx     # Product management
│   │   ├── Categories.jsx   # Category management
│   │   ├── Reports.jsx      # Sales reports
│   │   └── Unauthorized.jsx # 403 page
│   ├── services/
│   │   └── api.js           # Centralized API client
│   ├── App.jsx              # Root component with route definitions
│   ├── main.jsx             # App entry point
│   └── index.css            # Global styles and CSS variables
├── .env.example             # Environment variable template
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
└── package.json
```

---

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- A running backend API (see environment setup below)

### 1. Clone the repository

```bash
git clone https://github.com/pandusatrianura/kasir_web_app.git
cd kasir_web_app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080   # URL of your backend API
VITE_API_KEY=your_api_key_here            # API key for X-API-Key header
```

### 4. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Command           | Description                        |
|-------------------|------------------------------------|
| `npm run dev`     | Start development server with HMR  |
| `npm run build`   | Build for production               |
| `npm run preview` | Preview the production build       |
| `npm run lint`    | Run ESLint checks                  |

---

## License

This project is private and not licensed for public distribution.
