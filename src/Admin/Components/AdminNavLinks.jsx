import React from "react";
import { NavLink } from "react-router-dom";
import { FaUsersCog, FaCogs, FaUsers } from "react-icons/fa";

const AdminNavLinks = ({ navLinkClass }) => (
  <>
    <li>
      <NavLink to="/dashboard/admin/settings" className={navLinkClass}>
        <FaCogs />
        Admin Settings
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/dashboard/admin/charity-requests"
        className="flex items-center gap-2"
      >
        <FaUsers /> Charity Requests
      </NavLink>
    </li>{" "}
    <li>
      <NavLink
        to="/dashboard/admin/assign-role"
        className="flex items-center gap-2"
      >
        <FaUsers /> Manage Users
      </NavLink>
    </li>
  </>
);

export default AdminNavLinks;
