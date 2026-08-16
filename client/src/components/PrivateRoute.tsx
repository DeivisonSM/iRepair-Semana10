import { Navigate, Outlet } from "react-router";
import { useAuth } from "../contexts/AuthContext";

export function PrivateRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <span className="text-sky-900 font-semibold animate-pulse">
          Verificando autenticação...
        </span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}