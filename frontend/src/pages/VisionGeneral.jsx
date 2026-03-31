import React from 'react';
import './VisionGeneral.css';

const VisionGeneral = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Sea bienvenido!</h1>
        <h2>LEES</h2>
      </div>

      <h3 className="section-title">Información operacional</h3>

      {/* Fila superior de tarjetas */}
      <div className="stats-grid">
        
        {/* Tarjeta 1: Solicitudes */}
        <div className="stat-card">
          <h4>Solicitudes</h4>
          <div className="stat-row">
            <div>
              <span className="stat-number black">541</span>
              <span className="stat-label">General</span>
            </div>
            <div>
              <span className="stat-number red">195</span>
              <span className="stat-label red">En retraso</span>
            </div>
          </div>
        </div>

        {/* Tarjeta 2: Laudos Emitidos e Informes */}
        <div className="stat-card">
          <h4>Laudos Emitidos</h4>
          <span className="stat-number black">510</span>
          
          <div className="informes-list">
            <h5>Informes</h5>
            <ul>
              <li><span>Mar., 2026</span> <strong>91</strong></li>
              <li><span>Feb., 2026</span> <strong>444</strong></li>
              <li><span>Ene., 2026</span> <strong>445</strong></li>
            </ul>
          </div>
        </div>

        {/* Tarjeta 3: Índice SLA */}
        <div className="stat-card">
          <h4>Índice de cumplimiento de SLA</h4>
          <div className="stat-row">
            <div>
              <span className="stat-number black">42.7%</span>
              <span className="stat-label">Global</span>
            </div>
            <div>
              <span className="stat-number gray">54.9%</span>
              <span className="stat-label">Electivo</span>
            </div>
            <div>
              <span className="stat-number red">40.4%</span>
              <span className="stat-label red">Urgencia</span>
            </div>
          </div>
          {/* Aquí iría el gráfico de barras en el futuro */}
          <div className="chart-placeholder">
            [ Espacio para el gráfico de barras ]
          </div>
        </div>
      </div>

      {/* Fila inferior de tarjetas */}
      <div className="stats-grid bottom-grid">
        <div className="stat-card-small">
          <h4>Rectificaciones</h4>
          <span className="stat-number black">17</span>
        </div>
        <div className="stat-card-small">
          <h4>Índice de rectificación</h4>
          <span className="stat-number green">3.33%</span>
        </div>
        <div className="stat-card-small">
          <h4>Recuerda</h4>
          <span className="stat-number black">0</span>
        </div>
        <div className="stat-card-small">
          <h4>Índice de retiros</h4>
          <span className="stat-number green">0.00%</span>
        </div>
      </div>

    </div>
  );
};

export default VisionGeneral;