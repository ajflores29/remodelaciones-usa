import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; 2025 Remodelaciones USA. Todos los derechos reservados.</p>
        <p className="mt-2">
          <button className="text-blue-200 hover:underline bg-transparent border-none cursor-pointer">
            Política de Privacidad
          </button> |{' '}
          <button className="text-blue-200 hover:underline bg-transparent border-none cursor-pointer">
            Términos de Servicio
          </button>
        </p>
        <p className="mt-2">Tel: +1(301)809-7610 | Email: patymejia@remodelacionesusa.com</p>
      </div>
    </footer>
  );
};

export default Footer;