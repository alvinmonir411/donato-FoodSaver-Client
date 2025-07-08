import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaCogs,
  FaUsers,
  FaClipboardList,
  FaInbox,
  FaStar,
} from "react-icons/fa";

const AdminNavLinks = ({ navLinkClass }) => (
  <>
    <li>
      <NavLink to="/dashboard/admin/settings" className={navLinkClass}>
        <FaCogs />
        Admin Settings
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/admin/charity-requests" className={navLinkClass}>
        <FaUsers />
        Manage Role Requests
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/admin/assign-role" className={navLinkClass}>
        <FaUsers />
        Manage Users
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/admin/manage-donations" className={navLinkClass}>
        <FaClipboardList />
        Manage Donations
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/admin/manage-requests" className={navLinkClass}>
        <FaInbox />
        Manage Requests
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/admin/feature-donations" className={navLinkClass}>
        <FaStar />
        Feature Donations
      </NavLink>
    </li>
  </>
);

export default AdminNavLinks;
