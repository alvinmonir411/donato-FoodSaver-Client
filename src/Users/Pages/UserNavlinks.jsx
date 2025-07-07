import React from "react";
import { NavLink } from "react-router-dom";
import { FaCogs, FaHandHoldingHeart, FaHeart } from "react-icons/fa";

const UserNavlinks = ({ navLinkClass }) => (
  <>
    <li>
      <NavLink to="/dashboard/user/add-donate" className={navLinkClass}>
        <FaHandHoldingHeart />
        Add-Donate
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/user/charity" className={navLinkClass}>
        <FaHeart /> Be A charity
      </NavLink>
    </li>
  </>
);

export default UserNavlinks;
