import React from "react";
import { HiOutlineMenu } from "react-icons/hi";
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import CommonNavLinks from "./CommonNavLinks";
import AdminNavLinks from "../Admin/Components/AdminNavLinks";
import useUserRole from "../Hooks/useUserRole";
import SidebarProfile from "./SidebarProfile ";
import UserNavlinks from "../Users/Pages/UserNavlinks";
import RestrurentNavlink from "../Restrunet/RestrurentNavlink";
import CharityNavLinks from "../Charity/CharityNavLinks";

const Dashboard = () => {
  const { role, isRoleLoading } = useUserRole();

  if (isRoleLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner text-blue-500"></span>
      </div>
    );
  }

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col relative">
        <label
          htmlFor="my-drawer-2"
          className="btn btn-square btn-ghost drawer-button lg:hidden absolute top-4 left-4 z-10"
          aria-label="Open drawer"
        >
          <HiOutlineMenu className="w-6 h-6" />
        </label>

        {/* Page content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-grow p-6"
        >
          <Outlet />
        </motion.div>
      </div>

      {/* Sidebar */}
      <motion.div
        className="drawer-side"
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
        <ul
          className="menu bg-white text-gray-800 min-h-full p-6 flex flex-col justify-between shadow-lg"
          style={{ width: "250px", borderRadius: "0 12px 12px 0" }}
        >
          {/* Top Links */}
          <div className="space-y-3 mt-10">
            <h1 className="font-bold capitalize text-blue-600 text-center md:text-4xl">
              {role}
            </h1>
            <CommonNavLinks />
            <div>{role === "admin" && <AdminNavLinks />}</div>
            <div>{role === "user" && <UserNavlinks />}</div>
            <div>{role === "Restaurant" && <RestrurentNavlink />}</div>
            <div>{role === "charity" && <CharityNavLinks />}</div>
          </div>

          {/* Bottom Profile + Logout */}
          <SidebarProfile />
        </ul>
      </motion.div>
    </div>
  );
};

export default Dashboard;
