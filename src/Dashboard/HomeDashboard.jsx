import React from "react";
import useUserRole from "../Hooks/useUserRole";
import DonationStats from "../Restrunet/DonationStats";
import CharityDashboard from "../Charity/CharityDashboard";

const HomeDashboard = () => {
  const { role } = useUserRole();
  return (
    <div>
      {role === "Restaurant" && <DonationStats />}
      {role === "charity" && <CharityDashboard />}
      {/* {role === "Restaurant" && <DonationStats />} */}
    </div>
  );
};

export default HomeDashboard;
