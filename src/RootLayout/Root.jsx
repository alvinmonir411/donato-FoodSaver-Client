import React from "react";
import { Outlet } from "react-router";
import Footer from "../LandingPageComponent/Footer";
import Navber from "../LandingPageComponent/Navber";

const Root = () => {
  return (
    <div>
      <Navber />
      <div className="min-h-[calc(100vh-300px)]">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Root;
