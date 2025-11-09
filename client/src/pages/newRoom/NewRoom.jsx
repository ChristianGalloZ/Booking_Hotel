import React from "react";
import "./newRoom.css";

export default function NewRoom() {
  return (
    <div className="newroom-container">
      <h2 className="page-title">Agregar Nueva Habitación</h2>

      <form className="room-form">
        <div className="form-group">
          <label>Número de habitación</label>
          <input type="text" placeholder="Ej. 305" />
        </div>

        <div className="form-group">
          <label>Tipo de habitación</label>
          <select>
            <option>Individual</option>
            <option>Doble</option>
            <option>Suite</option>
          </select>
        </div>

        <div className="form-group">
          <label>Precio por noche</label>
          <input type="number" placeholder="Ej. 180000" />
        </div>

        <div className="form-group">
          <label>Estado</label>
          <select>
            <option>Disponible</option>
            <option>Ocupada</option>
            <option>Mantenimiento</option>
          </select>
        </div>

        <button type="submit" className="btn-submit">Guardar habitación</button>
      </form>
    </div>
  );
}
