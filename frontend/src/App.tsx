// src/AppRoutes.tsx
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router";

// Layouts
import AuthLayout from "./layouts/AuthLayout.tsx";
import { DashboardLayout } from "./layouts/DashboardLayout.tsx";

// Modules
import Dashboard from "./modules/dashboard/pages/index.tsx";
import Login from "./modules/auth/pages/Login.tsx";
import Register from "./modules/auth/pages/Register.tsx";
import NotFound from "./shared/components/NotFound.tsx";

// Auth Provider
import { AuthProvider } from "./modules/auth";

// Router definition
const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    element: <DashboardLayout />,
    children: [
      { path: "/dashboard", element: <Dashboard /> },
    ],
  },
  // Catch-all (404)
  {
    path: "*",
    element: <NotFound />
  },
]);

export default function AppRoutes() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
