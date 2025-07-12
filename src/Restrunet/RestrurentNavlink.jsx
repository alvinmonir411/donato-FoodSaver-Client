import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUserCircle,
  FaPlusSquare,
  FaListUl,
  FaClipboardCheck,
} from "react-icons/fa";

const RestrurentNavlink = () => {
  const getLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg transition ${
      isActive
        ? "text-indigo-600 font-semibold bg-indigo-50"
        : "text-gray-700 hover:text-indigo-500"
    }`;

  return (
    <>
      <li>
        <NavLink to="/dashboard/restaurant-profile" className={getLinkClass}>
          <FaUserCircle />
          Restaurant Profile
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/add-donation" className={getLinkClass}>
          <FaPlusSquare />
          Add Donation
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/my-donations" className={getLinkClass}>
          <FaListUl />
          My Donations
        </NavLink>
      </li>
      <li>
        <NavLink to="/dashboard/requested-donations" className={getLinkClass}>
          <FaClipboardCheck />
          Requested Donations
        </NavLink>
      </li>
    </>
  );
};

export default RestrurentNavlink;
