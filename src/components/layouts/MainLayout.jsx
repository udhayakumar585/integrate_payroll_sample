import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../common/Sidebar";
import "../../styles/App.css";

const MainLayout = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;