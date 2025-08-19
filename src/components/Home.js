import React from 'react';

const Home = () => {
  return (
    <div className="bg-gray-100">
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Transforma tu Hogar en Estados Unidos</h2>
          <p className="text-lg mb-6">Expertos en remodelaciones de cocinas, baños, exteriores y más, cumpliendo con las normas de EE.UU.</p>
          <a href="/contacto" className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">Contáctanos Ahora</a>
        </div>
      </section>
      <section className="container mx-auto px-4 py-12">
        <h3 className="text-2xl font-semibold mb-6 text-center">Por Qué Elegirnos</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="text-xl font-bold">Calidad Garantizada</h4>
            <p>Materiales de primera y cumplimiento de códigos de construcción.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="text-xl font-bold">Experiencia en EE.UU.</h4>
            <p>Más de 10 años remodelando hogares en todo el país.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="text-xl font-bold">Diseños Modernos</h4>
            <p>Tendencias 2025: casas inteligentes y sostenibles.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;