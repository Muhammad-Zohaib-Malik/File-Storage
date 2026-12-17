import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/features/auth/state/AuthContext";
import AuthLoader from "@/features/auth/components/AuthLoader";

const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <AuthLoader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
