import { useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../Auth/AuthProvider";

const SidebarProfile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      Swal.fire({
        icon: "success",
        title: "Logged out",
        text: "You have been successfully logged out.",
        timer: 2000,
        showConfirmButton: false,
      });
      navigate("/login");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Logout failed",
        text: error.message,
      });
    }
  };

  return (
    <div className="mt-4 border-t pt-4">
      <div className="flex items-center space-x-3 px-2 mb-4">
        <img src={user?.photoURL} className="w-16 h-16 rounded-full" alt="" />
        <div>
          <p className="font-semibold text-gray-900">
            {user?.displayName || "Dashboard User"}
          </p>
          <p className="text-sm text-gray-500 truncate max-w-[150px]">
            {user?.email || "No email"}
          </p>
        </div>
      </div>
      <button
        onClick={handleLogout}
        className="btn btn-sm btn-error w-full hover:btn-error/90 transition"
      >
        Logout
      </button>
    </div>
  );
};

export default SidebarProfile;
