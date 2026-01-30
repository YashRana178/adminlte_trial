import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = ({ toggleSidebar }) => {
const [dark, setDark] = useState(
    localStorage.getItem("darkMode") === "true"
  );
  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
    localStorage.setItem("darkMode", dark);
  }, [dark]);

  const navigate = useNavigate();

  // Get logged-in user info from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("isAuth");
    localStorage.removeItem("user");
    navigate("/login");
  };
  

  return (
    <>
    <nav>
     

      
    </nav>
    <nav className="navbar navbar-light bg-light px-4 d-flex justify-content-between">
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-outline-secondary" onClick={toggleSidebar}>
          ☰
        </button>
        <button
        className="btn btn-outline-dark"
        onClick={() => setDark(!dark)}
      >
        {dark ? "☀ Light" : "🌙 Dark"}
      </button>

        <span className="navbar-brand mb-0 h1">Dashboard</span>
      </div>
      

      <div className="d-flex align-items-center gap-3">
        {user && (
          <span className="text-muted">
            {user.name} ({user.email})
          </span>
        )}
        
        <button className="btn btn-secondary" onClick={logout}>
          Logout
        </button>
        
      </div>
    </nav>
    
    </>
  );
};

export default Navbar;
