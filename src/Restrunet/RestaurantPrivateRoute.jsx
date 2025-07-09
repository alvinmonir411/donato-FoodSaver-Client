import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../Auth/AuthProvider";
import useUserRole from "../Hooks/useUserRole";
import LoadingSpiner from "../Shared/LoadingSpiner";

const RestaurantPrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const { role, isLoading: roleLoading } = useUserRole();
  const location = useLocation();

  if (loading || roleLoading) {
    return <LoadingSpiner />;
  }

  if (user && role === "Restaurant") {
    return children;
  }

  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default RestaurantPrivateRoute;
