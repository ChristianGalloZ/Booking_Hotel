/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHotel,
  FaBed,
  FaUsers,
  FaClipboardList,
} from "react-icons/fa";
import "./home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* 🔹 HEADER SECTION */}
      <header className="top-header">
        <div className="logo">
          <FaHotel className="logo-icon" />
          <h1>HotelPro Management</h1>
        </div>

        {/* 🔹 NAVIGATION MENU */}
        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Inicio
          </NavLink>
          <NavLink to="/hotels" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Hoteles
          </NavLink>
          <NavLink to="/reservas" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Reservas
          </NavLink>
          <NavLink to="/clientes" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Clientes
          </NavLink>
          <NavLink to="/reportes" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Reportes
          </NavLink>
        </nav>
      </header>

      {/* 🔹 HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h2>Gestión Hotelera Inteligente</h2>
          <p>
            Controla reservas, habitaciones, clientes y operaciones desde un único
            panel. Optimiza la administración y mejora la experiencia de tus huéspedes.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => navigate("/hotels")}>
              Explorar Hoteles
            </button>
            <button className="btn-secondary" onClick={() => navigate("/reservas")}>
              Agregar Reserva
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
            alt="Hotel principal"
          />
        </div>
      </section>

      {/* 🔹 STATISTICS SECTION */}
      <section className="stats-section">
        <div className="stat-card">
          <FaHotel className="stat-icon" />
          <h3>25</h3>
          <p>Hoteles registrados</p>
        </div>

        <div className="stat-card">
          <FaBed className="stat-icon" />
          <h3>142</h3>
          <p>Habitaciones disponibles</p>
        </div>

        <div className="stat-card">
          <FaClipboardList className="stat-icon" />
          <h3>58</h3>
          <p>Reservas activas</p>
        </div>

        <div className="stat-card">
          <FaUsers className="stat-icon" />
          <h3>320</h3>
          <p>Clientes registrados</p>
        </div>
      </section>

      {/* 🔹 ABOUT SECTION */}
      <section className="about-section">
        <div className="about-text">
          <h2>¿Por qué elegir HotelPro?</h2>
          <p>
            Nuestra plataforma ofrece una experiencia integral para la administración hotelera.
            Desde la gestión de huéspedes hasta la visualización de reportes en tiempo real,
            cada detalle está pensado para optimizar tus operaciones y ofrecer una
            interfaz intuitiva y moderna.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1501117716987-c8e1ecb21068?auto=format&fit=crop&w=900&q=80"
            alt="Lobby hotel"
          />
        </div>
      </section>

      {/* 🔹 FOOTER */}
      <footer className="footer">
        <p>© 2025 HotelPro Management. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
