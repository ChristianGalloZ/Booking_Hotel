import React from "react";
import { FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <h2>Panel de Administración Hotelera</h2>
      <div className="user-info">
        <FaUserCircle size={28} />
        <span>Administrador</span>
      </div>
    </div>
  );
}
