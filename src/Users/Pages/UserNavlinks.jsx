import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaCogs,
  FaHandHoldingHeart,
  FaHeart,
  FaUser,
  FaStar,
  FaHistory,
  FaRegHeart,
} from "react-icons/fa";

const UserNavlinks = ({ navLinkClass }) => (
  <>
    <li>
      <NavLink to="/dashboard/profile" className={navLinkClass}>
        <FaUser />
        My Profile
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/user/charity" className={navLinkClass}>
        <FaHeart />
        Request Charity Role
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/favorites" className={navLinkClass}>
        <FaRegHeart />
        Favorites
      </NavLink>
    </li>

    <li>
      <NavLink to="/dashboard/reviews" className={navLinkClass}>
        <FaStar />
        My Reviews
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/transactions" className={navLinkClass}>
        <FaHistory />
        Transaction History
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard/add-donation" className={navLinkClass}>
        <FaHandHoldingHeart />
        Add-Donate
      </NavLink>
    </li>
  </>
);

export default UserNavlinks;
