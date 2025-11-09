/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import "./home.css";
// eslint-disable-next-line no-unused-vars
import { FaHotel, FaBed, FaUsers, FaClipboardList, FaChartLine } from "react-icons/fa";

export default function Home() {
  return (
    <div className="home-container">
      <header className="top-header">
        <div className="logo">
          <FaHotel className="logo-icon" />
          <h1>HotelPro Management</h1>
        </div>
        <nav className="nav-links">
          <a href="#">Inicio</a>
          <a href="#">Hoteles</a>
          <a href="#">Reservas</a>
          <a href="#">Clientes</a>
          <a href="#">Reportes</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h2>Gestión Hotelera Inteligente</h2>
          <p>
            Controla reservas, habitaciones, clientes y operaciones desde un único
            panel. Optimiza la administración y mejora la experiencia de tus huéspedes.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Explorar Hoteles</button>
            <button className="btn-secondary">Agregar Reserva</button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
            alt="Hotel principal"
          />
        </div>
      </section>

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

      <footer className="footer">
        <p>© 2025 HotelPro Management. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
