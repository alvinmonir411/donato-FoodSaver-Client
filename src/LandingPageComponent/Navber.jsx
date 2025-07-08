import React, { useContext } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { NavLink } from "react-router";
import { AuthContext } from "../Auth/AuthProvider";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const Navber = () => {
  const { user, setLoading, loading, setUser, logout } =
    useContext(AuthContext);
  const Navlinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-3 py-1 transition-all rounded ${
              isActive ? "underline text-blue-500 font-semibold" : ""
            }`
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/donations"
          className={({ isActive }) =>
            `px-3 py-1 transition-all rounded ${
              isActive ? "underline text-blue-500 font-semibold" : ""
            }`
          }
        >
          All Donations
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `px-3 py-1 transition-all rounded ${
              isActive ? "underline text-blue-500 font-semibold" : ""
            }`
          }
        >
          About
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/services"
          className={({ isActive }) =>
            `px-3 py-1 transition-all rounded ${
              isActive ? "underline text-blue-500 font-semibold" : ""
            }`
          }
        >
          Services
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `px-3 py-1 transition-all rounded ${
              isActive ? "underline text-blue-500 font-semibold" : ""
            }`
          }
        >
          Contact
        </NavLink>
      </li>
      <li>
        <NavLink
          to="dashboard"
          className={({ isActive }) =>
            `px-3 py-1 transition-all rounded ${
              isActive ? "underline text-blue-500 font-semibold" : ""
            }`
          }
        >
          Dashboard
        </NavLink>
      </li>
    </>
  );
  const handleLogOut = () => {
    logout()
      .then(() => {
        setUser(null);
        setLoading(false);
        toast.success("you have Successfully LogOut");
      })
      .catch((error) => {
        console.error("Logout error:", error.message);
        setLoading(false);
      });
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className=" bg-base-100 shadow-sm"
    >
      <div className="navbar">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <RxHamburgerMenu />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {Navlinks}
            </ul>
          </div>
          <a href="/" className="flex items-center gap-2">
            <img
              src="/NavLogo1.png"
              alt=""
              className="w-16 h-16 md:w-18 md:h-18 rounded-full object-cover border-2 border-pink-500 shadow-md"
            />
            <span className="hidden md:block text-xl font-semibold text-blue-700 tracking-wide">
              Donato
            </span>
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{Navlinks}</ul>
        </div>
        <div className="navbar-end">
          <input
            type="checkbox"
            value="dark"
            className="toggle theme-controller mr-2 "
          />
          <div className="flex gap-2">
            {loading ? (
              <>
                <span className="loading loading-spinner text-primary"></span>{" "}
              </>
            ) : user ? (
              <>
                {" "}
                <input
                  type="text"
                  placeholder="Search"
                  className="input input-bordered w-24 md:w-auto"
                />{" "}
                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                  >
                    <div className="w-10 rounded-full">
                      <img
                        alt="Tailwind CSS Navbar component"
                        src={user?.photoURL}
                      />
                    </div>
                  </div>
                  <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                  >
                    <li>
                      <NavLink to="dashboard">Dashboard</NavLink>
                    </li>
                    <li>
                      <NavLink to="updateProfile">Update Profile</NavLink>
                    </li>
                    <li>
                      <button onClick={() => handleLogOut()}>LogOut</button>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                <NavLink className="btn btn-ghost" to="login">
                  Login
                </NavLink>
                <NavLink className="btn btn-ghost" to="register">
                  Creat Account
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Navber;
