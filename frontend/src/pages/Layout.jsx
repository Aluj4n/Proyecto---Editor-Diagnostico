import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const Layout = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Menú Superior */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', borderBottom: '1px solid #ccc', alignItems: 'center' }}>
        <div style={{ color: '#0d6efd', fontSize: '24px', fontWeight: 'bold' }}>LEES</div>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/vision-general" style={{ textDecoration: 'none', color: '#0d6efd', fontWeight: 'bold' }}>Visión general</Link>
          <Link to="/solicitudes" style={{ textDecoration: 'none', color: '#0d6efd', fontWeight: 'bold' }}>Solicitudes</Link>
          {/* Aquí agregamos el nuevo botón */}
          <Link to="/generar-informe" style={{ textDecoration: 'none', color: '#0d6efd', fontWeight: 'bold' }}>Generar informe</Link>
        </div>
      </nav>

      {/* Aquí cargará el contenido de cada página */}
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;