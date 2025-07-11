import React from "react";
import { NavLink } from "react-router-dom";
import { FaUser, FaHeart, FaRegHeart, FaStar, FaHistory } from "react-icons/fa";

const UserNavlinks = () => {
  const baseClass =
    "flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 font-medium";
  const activeClass = "bg-blue-100 text-blue-600 font-semibold";
  const inactiveClass = "text-gray-700 hover:bg-gray-100 hover:text-blue-500";

  const linkClass = ({ isActive }) =>
    `${baseClass} ${isActive ? activeClass : inactiveClass}`;

  return (
    <>
      <li>
        <NavLink to="/dashboard/profile" className={linkClass}>
          <FaUser className="text-lg" />
          My Profile
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/user/charity" className={linkClass}>
          <FaHeart className="text-lg" />
          Request Charity Role
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/favorites" className={linkClass}>
          <FaRegHeart className="text-lg" />
          Favorites
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/reviews" className={linkClass}>
          <FaStar className="text-lg" />
          My Reviews
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/transactions" className={linkClass}>
          <FaHistory className="text-lg" />
          Transaction History
        </NavLink>
      </li>
    </>
  );
};

export default UserNavlinks;
