import React from 'react';

const Portfolio = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-6 text-center">Nuestro Portafolio</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" alt="Cocina remodelada" className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="text-lg font-semibold">Cocina Moderna</h3>
            <p>Los Ángeles, CA - 2025</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="https://images.unsplash.com/photo-1600566752355-35792bedcfea" alt="Baño renovado" className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="text-lg font-semibold">Baño de Lujo</h3>
            <p>Miami, FL - 2024</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" alt="Ampliación" className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="text-lg font-semibold">Ampliación Residencial</h3>
            <p>Houston, TX - 2023</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;