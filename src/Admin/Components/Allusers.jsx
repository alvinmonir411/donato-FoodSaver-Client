import React, { useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../../Auth/AuthProvider";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { FaTrashAlt, FaUserShield, FaUser, FaUserPlus } from "react-icons/fa";

const Allusers = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user: currentUser } = useContext(AuthContext);

  const MAIN_ADMIN_EMAIL = "alvinmonir411@gmail.com";

  // Toast helper
  const showToast = (title, icon = "success") => {
    Swal.fire({
      title,
      icon,
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
    });
  };

  // Fetch users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/allUsers");
      return res.data;
    },
  });

  // Delete user mutation
  const deleteUserMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.delete(`/users/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
      showToast("User deleted successfully!");
    },
    onError: (err) => {
      if (err.response?.status === 403) {
        Swal.fire({
          icon: "error",
          title: "Access Denied",
          text: "You cannot delete the main admin!",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Something went wrong while deleting.",
        });
      }
    },
  });

  // Promote to admin mutation
  const makeAdminMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.patch(`/users/makeAdmin/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
      showToast("User promoted to admin!");
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to promote user.",
      });
    },
  });

  // Confirm delete
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This user will be deleted permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      confirmButtonColor: "#d33",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteUserMutation.mutate(id);
      }
    });
  };

  // Confirm make admin
  const handleMakeAdmin = (id) => {
    Swal.fire({
      title: "Make Admin?",
      text: "This user will be granted admin privileges.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, promote",
      confirmButtonColor: "#3085d6",
    }).then((result) => {
      if (result.isConfirmed) {
        makeAdminMutation.mutate(id);
      }
    });
  };

  if (isLoading) return <p className="text-center mt-20">Loading users...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-6">All Users</h1>
      <div className="overflow-x-auto shadow rounded">
        <table className="table w-full">
          <thead className="bg-base-200 text-base">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((usr, index) => (
              <tr key={usr._id} className="hover">
                <td>{index + 1}</td>
                <td>{usr.name || "N/A"}</td>
                <td>{usr.email}</td>
                <td>
                  {usr.role === "admin" ? (
                    <span className="badge badge-error gap-2">
                      <FaUserShield /> Admin
                    </span>
                  ) : (
                    <span className="badge badge-neutral gap-2">
                      <FaUser /> User
                    </span>
                  )}
                </td>
                <td>
                  {new Date(usr.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="flex gap-2">
                  {/* Show delete only if current user is main admin and target is not main admin */}
                  {currentUser?.email === MAIN_ADMIN_EMAIL &&
                    usr.email !== MAIN_ADMIN_EMAIL && (
                      <button
                        onClick={() => handleDelete(usr._id)}
                        className="btn btn-sm btn-error"
                      >
                        <FaTrashAlt className="mr-1" />
                        Delete
                      </button>
                    )}

                  {/* Show "Make Admin" if current user is main admin, target is not admin, and target is not main admin */}
                  {currentUser?.email === MAIN_ADMIN_EMAIL &&
                    usr.role !== "admin" &&
                    usr.email !== MAIN_ADMIN_EMAIL && (
                      <button
                        onClick={() => handleMakeAdmin(usr._id)}
                        className="btn btn-sm btn-primary"
                      >
                        <FaUserPlus className="mr-1" />
                        Make Admin
                      </button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Allusers;
