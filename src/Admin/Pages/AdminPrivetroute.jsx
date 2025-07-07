import { Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../Auth/AuthProvider";
import useUserRole from "./../../Hooks/useUserRole";
import LoadingSpiner from "./../../Shared/LoadingSpiner";

const AdminPrivetroute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const { role, isRoleLoading } = useUserRole();
  const location = useLocation();

  if (loading || isRoleLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpiner />
      </div>
    );
  }

  if (user && role === "admin") {
    return children;
  }

  return <Navigate to="/" state={{ from: location }} replace />;
};

export default AdminPrivetroute;
