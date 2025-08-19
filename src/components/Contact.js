import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Configura EmailJS con tu Public Key
    emailjs.init('4a5HO6TYsFEElwY84'); // Reemplaza con tu Public Key de EmailJS

    // Envía el correo
    emailjs.send('service_04nliuw', 'template_gp85sm9', formData)
      .then(() => {
        setStatus('¡Mensaje enviado con éxito! Te contactaremos pronto.');
        setFormData({ name: '', email: '', message: '' });
      })
      .catch((error) => {
        setStatus('Error al enviar el mensaje. Inténtalo de nuevo.');
        console.error('Error de EmailJS:', error);
      });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-6 text-center">Contacto</h2>
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label htmlFor="name" className="block text-lg font-semibold">Nombre</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-lg font-semibold">Correo Electrónico</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="block text-lg font-semibold">Mensaje</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            rows="5"
            required
          ></textarea>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Enviar
        </button>
        {status && <p className="mt-4 text-center">{status}</p>}
      </form>
    </div>
  );
};

export default Contact;