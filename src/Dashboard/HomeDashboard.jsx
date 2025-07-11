import React from "react";
import useUserRole from "../Hooks/useUserRole";
import DonationStats from "../Restrunet/DonationStats";
import CharityDashboard from "../Charity/CharityDashboard";
import AdminDashboard from "../Admin/Pages/AdminDashboard";

const HomeDashboard = () => {
  const { role } = useUserRole();
  return (
    <div>
      {role === "Restaurant" && <DonationStats />}
      {role === "charity" && <CharityDashboard />}
      {role === "admin" && <AdminDashboard />}
    </div>
  );
};

export default HomeDashboard;
