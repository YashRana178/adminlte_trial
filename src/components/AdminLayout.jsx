import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="d-flex">
      <Sidebar collapsed={collapsed} />

      <div
        className="flex-grow-1"
        style={{
          marginLeft: collapsed ? "80px" : "250px",
          transition: "margin-left 0.3s ease"
        }}
      >
        <Navbar toggleSidebar={() => setCollapsed(!collapsed)} />

        <div className="container-fluid mt-4">
          {/* 🔥 THIS IS REQUIRED */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
