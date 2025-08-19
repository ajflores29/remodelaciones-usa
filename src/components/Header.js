import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-blue-700 text-white py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Remodelaciones USA</h1>
        <nav>
          <ul className="flex space-x-6">
            <li><Link to="/" className="hover:text-blue-200">Inicio</Link></li>
            <li><Link to="/sobre-nosotros" className="hover:text-blue-200">Sobre Nosotros</Link></li>
            <li><Link to="/servicios" className="hover:text-blue-200">Servicios</Link></li>
            <li><Link to="/portafolio" className="hover:text-blue-200">Portafolio</Link></li>
            <li><Link to="/blog" className="hover:text-blue-200">Blog</Link></li>
            <li><Link to="/contacto" className="hover:text-blue-200">Contacto</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;