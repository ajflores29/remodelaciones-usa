import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-blue-700 text-white py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Remodelaciones USA</h1>
        {/* Botón hamburguesa para móviles */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
        {/* Menú de navegación */}
        <nav className={`${isMenuOpen ? 'block' : 'hidden'} md:block`}>
          <ul
            className={`flex flex-col md:flex-row md:space-x-6 ${
              isMenuOpen ? 'space-y-4 mt-4' : ''
            } md:space-y-0 md:mt-0`}
          >
            <li>
              <Link
                to="/"
                className="block hover:text-blue-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </Link>
            </li>
            <li>
              <Link
                to="/sobre-nosotros"
                className="block hover:text-blue-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre Nosotros
              </Link>
            </li>
            <li>
              <Link
                to="/servicios"
                className="block hover:text-blue-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Servicios
              </Link>
            </li>
            <li>
              <Link
                to="/portafolio"
                className="block hover:text-blue-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Portafolio
              </Link>
            </li>
            <li>
              <Link
                to="/blog"
                className="block hover:text-blue-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                to="/contacto"
                className="block hover:text-blue-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;