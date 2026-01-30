import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaUser } from "react-icons/fa";
import { useState } from "react";

const Sidebar = ({ collapsed }) => {
  const [hovered, setHovered] = useState(false);

  // expand if hovered OR not collapsed
  const expanded = hovered || !collapsed;

  return (
    <div
      className="bg-dark text-white d-flex flex-column"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: expanded ? "250px" : "80px",
        minHeight: "100vh",
        transition: "width 0.3s ease",
      }}
    >
      <div className="text-center py-3">
        <h4
          className="mb-0"
          style={{ fontSize: expanded ? "1.8rem" : "1.5rem" }}
        >
          {expanded ? "AdminLTE" : "ALTE"}
        </h4>
      </div>

      <ul className="nav flex-column mt-3">
        <li className="nav-item">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link d-flex align-items-center gap-2 text-white px-3 ${
                isActive ? "bg-secondary" : ""
              }`
            }
          >
            <FaTachometerAlt />
            {expanded && <span>Dashboard</span>}
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center gap-2 text-white px-3 ${
                isActive ? "bg-secondary" : ""
              }`
            }
          >
            <FaUsers />
            {expanded && <span>Users</span>}
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center gap-2 text-white px-3 ${
                isActive ? "bg-secondary" : ""
              }`
            }
          >
            <FaUser />
            {expanded && <span>Profile</span>}
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
