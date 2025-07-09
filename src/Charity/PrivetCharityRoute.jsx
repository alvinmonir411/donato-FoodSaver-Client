import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../Auth/AuthProvider";
import useUserRole from "../Hooks/useUserRole";
import LoadingSpiner from "./../Shared/LoadingSpiner";

const PrivetCharityRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();
  const { role, isRoleLoading } = useUserRole();

  if (loading || isRoleLoading) {
    return <LoadingSpiner />;
  }

  if (user && role === "charity") {
    return children;
  }

  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default PrivetCharityRoute;
