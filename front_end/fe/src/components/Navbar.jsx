import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-left" onClick={goHome} style={{ cursor: "pointer" }}>
        <img src="./logo.png" alt="React Logo" className="navbar-logo" />
        <h1 className="navbar-title">LumiLang</h1>
      </div>
    </header>
  );
};

export default Navbar;
