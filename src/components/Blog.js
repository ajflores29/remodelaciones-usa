import React from 'react';

const Blog = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-6 text-center">Blog</h2>
      <div className="space-y-6">
        <article className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Tendencias en Remodelaciones para 2025</h3>
          <p>Casas inteligentes y sostenibilidad: lo que necesitas saber.</p>
          <button className="text-blue-600 hover:underline bg-transparent border-none cursor-pointer">
            Leer más
          </button>
        </article>
        <article className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Costos de Remodelar una Cocina en EE.UU.</h3>
          <p>Presupuestos promedio y cómo ahorrar en 2025.</p>
          <button className="text-blue-600 hover:underline bg-transparent border-none cursor-pointer">
            Leer más
          </button>
        </article>
      </div>
    </div>
  );
};

export default Blog;