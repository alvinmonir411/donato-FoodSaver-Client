import { useContext } from "react";

import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import { AuthContext } from "../Auth/AuthProvider";

const useUserRole = () => {
  const { user, loading } = useContext(AuthContext);
  console.log(user?.email);
  const axiosSecure = useAxiosSecure();

  const { data: role = null, isLoading } = useQuery({
    enabled: !loading && !!user?.email,
    queryKey: ["user-role", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`users/role/${user.email}`);
      return res.data?.role;
    },
  });
  console.log(role);
  return { role, isRoleLoading: loading || isLoading };
};

export default useUserRole;
