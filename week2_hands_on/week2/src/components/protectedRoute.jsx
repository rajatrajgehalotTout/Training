import { Navigate } from "react-router-dom";
import { useUserAuth } from "../hooks/userAuth.js";

export default function ProtectedRoute({ children }) {
  const { contextData } = useUserAuth();
  if (!contextData.flag) {
    return <Navigate to="/login" />;
  }
  return children;
}
