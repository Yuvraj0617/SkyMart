import { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { AuthContext } from "../Context/Auth";

export default function PublicRoute() {
  const { isAuthenticated } = useContext(AuthContext);

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
}
