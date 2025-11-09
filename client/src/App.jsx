import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import Navbar from "./components/Nabvar/Navbar";
import Home from "./pages/home/Home";
import Hotel from "./pages/hotel/Hotel";
import List from "./pages/list/List";
import NewRoom from "./pages/newRoom/NewRoom";
import Login from "./pages/login/Login";
import "./styles/layout.css";

export default function App() {
  return (
    <Router>
      <div className="dashboard-layout">
        <Sidebar />
        <div className="main-content">
          <Navbar />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/hoteles" element={<Hotel />} />
              <Route path="/reservas" element={<List />} />
              <Route path="/nueva-habitacion" element={<NewRoom />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}
