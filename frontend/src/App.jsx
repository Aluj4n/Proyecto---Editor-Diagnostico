import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './pages/Layout';
import VisionGeneral from './pages/VisionGeneral';
import Solicitudes from './pages/Solicitudes';
// Importamos la nueva vista
import GenerarInforme from './pages/GenerarInforme';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route element={<Layout />}>
          <Route path="/vision-general" element={<VisionGeneral />} />
          <Route path="/solicitudes" element={<Solicitudes />} />
          {/* Agregamos la nueva ruta */}
          <Route path="/generar-informe" element={<GenerarInforme />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;