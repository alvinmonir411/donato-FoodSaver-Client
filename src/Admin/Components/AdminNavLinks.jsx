import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUserShield,
  FaUserCog,
  FaUserFriends,
  FaClipboardCheck,
  FaStar,
} from "react-icons/fa";

const AdminNavLinks = ({ navLinkClass }) => {

console.log

  const getActiveClass = ({ isActive }) =>
    `${navLinkClass} ${
      isActive ? "text-white bg-green-600 font-semibold" : "text-gray-700"
    }`;

  return (
    <>
      <li>
        <NavLink to="/dashboard/admin/profile" className={getActiveClass}>
          <FaUserShield />
          Admin Profile
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/dashboard/admin/charity-requests"
          className={getActiveClass}
        >
          <FaUserCog />
          Role Requests
        </NavLink>
      </li>

      <li>
        <NavLink to="/dashboard/admin/assign-role" className={getActiveClass}>
          <FaUserFriends />
          Manage Users
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/dashboard/admin/manage-donations"
          className={getActiveClass}
        >
          <FaClipboardCheck />
          Manage Donations
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/dashboard/admin/feature-donations"
          className={getActiveClass}
        >
          <FaStar />
          Feature Donations
        </NavLink>
      </li>
    </>
  );
};

export default AdminNavLinks;
