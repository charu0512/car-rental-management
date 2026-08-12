import { Navigate } from "react-router-dom";

function AdminProtectedRoute({ children }) {
  const adminUser =
    JSON.parse(localStorage.getItem("adminUser")) || null;

  if (!adminUser || adminUser.role !== "admin") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default AdminProtectedRoute;