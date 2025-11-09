import React from "react";
import "./list.css";

export default function List() {
  const reservas = [
    { id: 1, cliente: "Juan Pérez", habitacion: 305, fecha: "2025-11-10", estado: "Confirmada" },
    { id: 2, cliente: "María López", habitacion: 210, fecha: "2025-11-12", estado: "Pendiente" },
    { id: 3, cliente: "Carlos Gómez", habitacion: 101, fecha: "2025-11-15", estado: "Cancelada" },
  ];

  return (
    <div className="list-container">
      <h2 className="page-title">Listado de Reservas</h2>
      <table className="list-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Habitación</th>
            <th>Fecha</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {reservas.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.cliente}</td>
              <td>{r.habitacion}</td>
              <td>{r.fecha}</td>
              <td className={`estado ${r.estado.toLowerCase()}`}>{r.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
