import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUser,
  FaClipboardList,
  FaTruck,
  FaGift,
  FaMoneyCheckAlt,
  FaRegHeart,
} from "react-icons/fa";

const CharityNavLinks = () => {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
      isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <div className="space-y-2">
      <NavLink to="/dashboard/charity/profile" className={linkStyle}>
        <FaUser /> Charity Profile
      </NavLink>
      <NavLink to="/dashboard/charity/requests" className={linkStyle}>
        <FaClipboardList /> My Requests
      </NavLink>
      <NavLink to="/dashboard/charity/pickups" className={linkStyle}>
        <FaTruck /> My Pickups
      </NavLink>
      <NavLink to="/dashboard/charity/received" className={linkStyle}>
        <FaGift /> Received Donations
      </NavLink>
      <NavLink to="/dashboard/charity/transactions" className={linkStyle}>
        <FaMoneyCheckAlt /> Transaction History
      </NavLink>
      <NavLink to="/dashboard/charity/Favoraite" className={linkStyle}>
        <FaRegHeart /> Favorites
      </NavLink>
    </div>
  );
};

export default CharityNavLinks;
