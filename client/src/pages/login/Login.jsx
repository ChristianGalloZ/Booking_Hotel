import React from "react";
import "./login.css";

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Acceso al Sistema</h2>
        <form>
          <label>Correo electrónico</label>
          <input type="email" placeholder="usuario@hotelpro.com" />

          <label>Contraseña</label>
          <input type="password" placeholder="••••••••" />

          <button type="submit">Iniciar sesión</button>
        </form>
      </div>
    </div>
  );
}
