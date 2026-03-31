import React from 'react';

const Solicitudes = () => {
  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      {/* Menú Lateral */}
      <aside style={{ width: '200px', borderRight: '1px solid #ccc', paddingRight: '10px' }}>
        <button style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '5px', textAlign: 'left', border: 'none', background: 'transparent', cursor: 'pointer', color: '#10b981', fontWeight: 'bold' }}>
          📁 Firmado
        </button>
        <button style={{ display: 'block', width: '100%', padding: '10px', textAlign: 'left', border: 'none', background: 'transparent', cursor: 'pointer', color: '#ef4444', fontWeight: 'bold' }}>
          📁 Cancelado
        </button>
      </aside>

      {/* Contenido Principal */}
      <section style={{ flex: 1 }}>
        <h3>Lista de Solicitudes</h3>
        <p>Aquí irá la tabla con las tomografías y pacientes.</p>
      </section>
    </div>
  );
};

export default Solicitudes;