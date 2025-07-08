import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUserCircle,
  FaPlusSquare,
  FaListUl,
  FaClipboardCheck,
} from "react-icons/fa";

const RestrurentNavlink = ({ navLinkClass }) => (
  <>
    <li>
      <NavLink to="/dashboard/restaurant-profile" className={navLinkClass}>
        <FaUserCircle />
        Restaurant Profile
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/add-donation" className={navLinkClass}>
        <FaPlusSquare />
        Add Donation
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/my-donations" className={navLinkClass}>
        <FaListUl />
        My Donations
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/requested-donations" className={navLinkClass}>
        <FaClipboardCheck />
        Requested Donations
      </NavLink>
    </li>
  </>
);

export default RestrurentNavlink;
