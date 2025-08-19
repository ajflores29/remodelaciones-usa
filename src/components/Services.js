import React from 'react';

const Services = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-6 text-center">Nuestros Servicios</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <li className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Remodelación de Cocinas</h3>
          <p>Diseños modernos con electrodomésticos de última generación.</p>
        </li>
        <li className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Renovación de Baños</h3>
          <p>Baños funcionales y elegantes, cumpliendo con ADA si es necesario.</p>
        </li>
        <li className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Ampliaciones</h3>
          <p>Expande tu hogar con estructuras seguras y bien diseñadas.</p>
        </li>
        <li className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Remodelaciones Exteriores</h3>
          <p>Patios, fachadas y jardines que impresionan.</p>
        </li>
      </ul>
    </div>
  );
};

export default Services;