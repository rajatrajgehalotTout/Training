import { Navigate } from "react-router-dom";
import { useUser } from "../hooks/userHook.js";
export default function ProtectedRoute({ children, roles }) {
  const { user } = useUser();
  if (!roles.includes(user?.role)) {
    return <Navigate to="/login" />;
  }
  return children;
}
