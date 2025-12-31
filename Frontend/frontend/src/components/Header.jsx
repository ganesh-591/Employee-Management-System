import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("logged"));

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("logged");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm py-3 fixed-top" 
    style={{ background: "linear-gradient(to right, #0d1b2a, #1b263b)" }}>




      <div className="container d-flex justify-content-between align-items-center">
     <Link to="/" className="navbar-brand fw-bold fs-3" style={{ color: "#06d6fa" }}>BridgeSoft</Link>



        {isLoggedIn && (
          <button
            className="btn btn-outline-primary px-4"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Header;
