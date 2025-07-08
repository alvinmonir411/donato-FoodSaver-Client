import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaClipboardList,
  FaBoxOpen,
  FaHome,
} from "react-icons/fa";

const CommonNavLinks = ({ navLinkClass }) => (
  <>
    <li>
      <NavLink to="/" className={navLinkClass}>
        <FaHome />
        Home
      </NavLink>
    </li>
    <li>
      <NavLink to="/dashboard" className={navLinkClass}>
        <FaTachometerAlt />
        Dashboard
      </NavLink>
    </li>
  </>
);

export default CommonNavLinks;
