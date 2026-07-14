import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

import UserLoginPage from "@/pages/auth/user/LoginPage";
import UserSignupPage from "@/pages/auth/user/SignupPage";
import AdminLoginPage from "@/pages/auth/admin/LoginPage";
import AdminSignupPage from "@/pages/auth/admin/SignupPage";

import UserBlogListPage from "@/pages/protected/UserBlogListPage";
import AdminDashboardPage from "@/pages/auth/admin/DashboardPage";


import NotFound from "./pages/PageNotFound";

const queryClient = new QueryClient();
const protectedElement = (element: React.ReactNode) => (
  <ProtectedRoute>{element}</ProtectedRoute>
);
const routes = [
  { path: "/login", element: <LoginPage /> },
  { index: true, element: <Navigate to="/user/list" replace />, protected: true },
  { path: "/signup", element: <SignupPage /> },
  { path: "/admin/signup", element: <SignupPage /> },
  { path: "/admin/login", element: <SignupPage /> },
  { path: "/", element: <DashboardPage />, protected: true },
  { path: "*", element: <NotFound /> },
];

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {routes.map(({ path, element, protected: isProtected }) => (
              <Route
                key={path}
                path={path}
                element={isProtected ? protectedElement(element) : element}
              />
            ))}
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;