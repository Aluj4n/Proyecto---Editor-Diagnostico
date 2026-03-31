import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  // 1. Activamos la función de navegación aquí
  const navigate = useNavigate();

  return (
    <div className="login-container">
      {/* Lado izquierdo - Formulario */}
      <div className="login-left">
        <div className="login-form-container">
          <h1 className="logo-text">LEES</h1>
          
          <form className="login-form">
            <input 
              type="email" 
              placeholder="Correo electrónico" 
              className="login-input"
            />
            <input 
              type="password" 
              placeholder="Contraseña" 
              className="login-input"
            />
            
            <a href="#" className="forgot-password">¿Perdiste tu contraseña?</a>
            
            {/* 2. Le agregamos el evento onClick al botón para que nos lleve a la otra ruta */}
            <button 
              type="button" 
              className="login-button"
              onClick={() => navigate('/vision-general')}
            >
              Iniciar sesión
            </button>
          </form>

          <a href="#" className="patient-access">Acceso del paciente</a>
        </div>
      </div>

      {/* Lado derecho - Mensaje de bienvenida */}
      <div className="login-right">
        <div className="welcome-content">
          <h2>Sea bienvenido!</h2>
          <p>Inicia sesión para acceder a tu cuenta.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;