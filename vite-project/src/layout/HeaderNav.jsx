import React from 'react';
import { NavLink } from 'react-router-dom';

const HeaderNav = () => {
  return (
    <header className='header'>
      <div className='logo'>
        <span>Z</span>
        <h3>Jbarquin Desarrollo Web</h3>
      </div>

      <nav>
        <ul>
          <li><NavLink to="/inicio">Inicio</NavLink></li>
          <li><NavLink to="/portafolio">Portafolio</NavLink></li>
          <li><NavLink to="/servicio">Servicios</NavLink></li>
          <li><NavLink to="/curriculum">Curriculum</NavLink></li>
          <li><NavLink to="/contacto">Contacto</NavLink></li>
        </ul>
      </nav>
    </header>
  );
};

export { HeaderNav };
