import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const ManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // Fetch all users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["all-users"],
    queryFn: async () => {
      const res = await axiosSecure.get("allUsers");
      return res.data;
    },
  });

  // Mutation to change user role
  const changeRoleMutation = useMutation({
    mutationFn: async ({ email, role }) => {
      const res = await axiosSecure.patch(`users/update-role`, { email, role });
      return res.data;
    },
    onSuccess: () => {
      toast.success("User role updated successfully");
      queryClient.invalidateQueries(["all-users"]);
    },
    onError: () => toast.error("Failed to update role"),
  });

  // Mutation to delete user completely (MongoDB only)
  const deleteUserMutation = useMutation({
    mutationFn: async (email) => {
      const res = await axiosSecure.delete(`users/${email}`);
      return res.data;
    },
    onSuccess: () => {
      toast.success("User deleted successfully");
      queryClient.invalidateQueries(["all-users"]);
    },
    onError: () => toast.error("Failed to delete user"),
  });

  // Function to handle role changes
  const handleRoleChange = (email, role) => {
    changeRoleMutation.mutate({ email, role });
  };

  // Handle delete or demote with SweetAlert2 confirmation
  const handleDeleteUser = async (user) => {
    const { email, role } = user;

    if (role === "User" || !role) {
      // Confirm delete user completely
      const result = await Swal.fire({
        title: "Are you sure?",
        text: `Delete user ${email} permanently? This action cannot be undone!`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        confirmButtonText: "Yes, delete!",
        cancelButtonText: "Cancel",
      });

      if (result.isConfirmed) {
        deleteUserMutation.mutate(email);
      }
    } else if (["Charity", "Restaurant", "admin"].includes(role)) {
      // Confirm demote to User role
      const result = await Swal.fire({
        title: `User is a ${role}`,
        text: `Do you want to demote this user to "User" role instead of deleting?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        confirmButtonText: "Yes, demote",
        cancelButtonText: "Cancel",
      });

      if (result.isConfirmed) {
        changeRoleMutation.mutate({ email, role: "User" });
      }
    } else {
      toast.error("Unexpected role detected. Cannot delete or demote.");
    }
  };

  if (isLoading) return <div className="text-center">Loading users...</div>;

  return (
    <div className="p-6 overflow-x-auto">
      <h2 className="text-2xl font-bold mb-4">Manage Users</h2>
      <table className="table w-full">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Current Role</th>
            <th>Make Charity</th>
            <th>Make Restaurant</th>
            <th>Make Admin</th>
            <th>Delete / Demote</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user._id}>
              <td>{index + 1}</td>
              <td>{user.name || "N/A"}</td>
              <td>{user.email}</td>
              <td className="capitalize">{user.role || "User"}</td>
              <td>
                <button
                  onClick={() => handleRoleChange(user.email, "Charity")}
                  className="btn btn-sm btn-info"
                  disabled={user.role === "Charity"}
                >
                  Make Charity
                </button>
              </td>
              <td>
                <button
                  onClick={() => handleRoleChange(user.email, "Restaurant")}
                  className="btn btn-sm btn-success"
                  disabled={user.role === "Restaurant"}
                >
                  Make Restaurant
                </button>
              </td>
              <td>
                <button
                  onClick={() => handleRoleChange(user.email, "admin")}
                  className="btn btn-sm btn-warning"
                  disabled={user.role === "admin"}
                >
                  Make Admin
                </button>
              </td>
              <td>
                <button
                  onClick={() => handleDeleteUser(user)}
                  className="btn btn-sm btn-error"
                >
                  Delete / Demote
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
