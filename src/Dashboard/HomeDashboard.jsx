import React from "react";
import useUserRole from "../Hooks/useUserRole";
import DonationStats from "../Restrunet/DonationStats";

const HomeDashboard = () => {
  const { role } = useUserRole();
  return <div>{role === "Restaurant" && <DonationStats />}</div>;
};

export default HomeDashboard;
