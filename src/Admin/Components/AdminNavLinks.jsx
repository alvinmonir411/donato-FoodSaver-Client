import React from "react";
import { NavLink } from "react-router-dom";
import { FaUsersCog, FaCogs } from "react-icons/fa";

const AdminNavLinks = ({ navLinkClass }) => (
  <>
    <li>
      <NavLink to="/dashboard/admin/users" className={navLinkClass}>
        <FaUsersCog />
        Manage Users
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/admin/settings" className={navLinkClass}>
        <FaCogs />
        Admin Settings
      </NavLink>
    </li>
  </>
);

export default AdminNavLinks;
