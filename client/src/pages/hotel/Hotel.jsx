import React from "react";
import "./hotel.css";
import { FaBed, FaUserTie, FaRegCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Hotel() {
  return (
    <div className="hotel-container">
      <h2 className="page-title">Gestión de Hoteles</h2>

      <div className="hotel-grid">
        <div className="hotel-card">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
            alt="Hotel"
          />
          <div className="hotel-info">
            <h3>Hotel Ocean View</h3>
            <p><FaMapMarkerAlt /> Cartagena, Colombia</p>
            <p><FaBed /> 120 Habitaciones</p>
            <p><FaUserTie /> Gerente: Ana Torres</p>
            <p><FaRegCalendarAlt /> Activo desde 2021</p>
          </div>
          <button className="btn-hotel">Ver detalles</button>
        </div>

        <div className="hotel-card">
          <img
            src="https://images.unsplash.com/photo-1551776235-dde6d4829808?auto=format&fit=crop&w=900&q=80"
            alt="Hotel"
          />
          <div className="hotel-info">
            <h3>Hotel Sierra Azul</h3>
            <p><FaMapMarkerAlt /> Medellín, Colombia</p>
            <p><FaBed /> 95 Habitaciones</p>
            <p><FaUserTie /> Gerente: Carlos Ruiz</p>
            <p><FaRegCalendarAlt /> Activo desde 2019</p>
          </div>
          <button className="btn-hotel">Ver detalles</button>
        </div>
      </div>
    </div>
  );
}
