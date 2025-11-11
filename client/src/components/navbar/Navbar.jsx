import React from "react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <h2>Panel de Administración Hotelera</h2>

      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/hotels">Hoteles</Link>
        <Link to="/login">Iniciar Sesión</Link>
      </div>

      <div className="user-info">
        <FaUserCircle size={28} />
        <span>Administrador</span>
      </div>
    </div>
  );
}
