import { Navigate } from "react-router-dom";

function PublicRoute({
  children,
}: {
  children: React.ReactNode;
}) {

  const isAuthenticated = false;

  return !isAuthenticated
    ? children
    : <Navigate to="/dashboard" />;
}

export default PublicRoute;