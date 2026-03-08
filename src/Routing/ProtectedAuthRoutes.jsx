import { Navigate } from "react-router";

export default function ProtectedAuthRoutes({ children }) {
  const token = localStorage.getItem("user_token");
  if (!token) {
    return children;
  }
  return <Navigate to={'/'}/>;
}
