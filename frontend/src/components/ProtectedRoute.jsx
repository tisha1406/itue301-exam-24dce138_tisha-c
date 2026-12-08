
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ requiredRole }) {
  const { token, role } = useAuth();

  // Check whether the user is logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Check whether the user has the required role
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/my-parcels" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
