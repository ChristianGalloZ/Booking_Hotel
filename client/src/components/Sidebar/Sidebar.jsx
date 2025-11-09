import React from "react";
import { Link } from "react-router-dom";
import { FaHotel, FaHome, FaList, FaBed, FaSignInAlt } from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Hotel<span>Admin</span></h2>
      <nav className="menu">
        <Link to="/"><FaHome /> Inicio</Link>
        <Link to="/hoteles"><FaHotel /> Hoteles</Link>
        <Link to="/reservas"><FaList /> Reservas</Link>
        <Link to="/nueva-habitacion"><FaBed /> Habitaciones</Link>
        <Link to="/login"><FaSignInAlt /> Login</Link>
      </nav>
    </div>
  );
}
