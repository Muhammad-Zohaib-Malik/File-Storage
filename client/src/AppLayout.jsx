import { Outlet } from "react-router-dom";
import { AuthProvider } from "@/features/auth/state/AuthContext";

const AppLayout = () => {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
};

export default AppLayout;
