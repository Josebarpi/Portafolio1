import React from 'react';

export const Footer = () => {
  const anioActual = new Date().getFullYear();

  return (
    <footer className='footer'>
      Portafolio Jose Barquin &copy; - {anioActual}
    </footer>
  );
};
