import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DirectoryView from "@/features/directory/pages/DirectoryView";
import Register from "@/features/auth/pages/Register";
import "./App.css";
import Login from "@/features/auth/pages/Login";
import UsersPage from "@/features/user/pages/UsersPage";
import UserProfile from "@/features/user/pages/UserProfile";
import SessionManagement from "@/features/sessions/pages/SessionManagement";
import Plans from "@/features/plans/pages/Plans";
import Home from "@/features/home/pages/Home";
import AppLayout from "@/AppLayout";
import ProtectedRoute from "@/features/auth/components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      // Protected Routes
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "/directory",
            element: <DirectoryView />,
          },
          {
            path: "/directory/:dirId",
            element: <DirectoryView />,
          },
          {
            path: "/users",
            element: <UsersPage />,
          },
          {
            path: "/plans",
            element: <Plans />,
          },
          {
            path: "/profile",
            element: <UserProfile />,
          },
          {
            path: "/sessions",
            element: <SessionManagement />,
          },
        ],
      },
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
