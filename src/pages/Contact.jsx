import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensaje enviado: ' + JSON.stringify(formData));
  };

  return (
    <div style={{ backgroundColor: '#FFD700', color: '#0050A0', padding: '20px', minHeight: '100vh' }}>
      <h1>Contacto</h1>
      <img src="https://picsum.photos/seed/contacto/600/300" alt="Contacto Lidl" style={{ width: '100%', maxWidth: '600px', margin: '20px 0', borderRadius: '10px' }} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2>Envíanos un Mensaje</h2>
          <form onSubmit={handleSubmit} style={{ backgroundColor: '#0050A0', color: '#FFD700', padding: '20px', borderRadius: '10px' }}>
            <div style={{ marginBottom: '15px' }}>
              <label>Nombre:</label>
              <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '5px', border: 'none' }} required />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Email:</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '5px', border: 'none' }} required />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Mensaje:</label>
              <textarea name="mensaje" value={formData.mensaje} onChange={handleChange} rows="5" style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '5px', border: 'none' }} required></textarea>
            </div>
            <button type="submit" style={{ backgroundColor: '#FFD700', color: '#0050A0', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>Enviar Mensaje</button>
          </form>
        </div>

        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2>Información de Contacto</h2>
          <div style={{ backgroundColor: '#0050A0', color: '#FFD700', padding: '20px', borderRadius: '10px' }}>
            <p><strong>Email:</strong> info@lidl.es</p>
            <p><strong>Teléfono:</strong> +34 900 123 456</p>
            <p><strong>Dirección:</strong> Calle Principal 123, Madrid, España</p>
            <p><strong>Horarios:</strong> Lunes a Domingo, 9:00 - 21:00</p>
          </div>

          <h2 style={{ marginTop: '20px' }}>Encuéntranos</h2>
          <img src="https://picsum.photos/seed/mapa/400/200" alt="Mapa de ubicación" style={{ width: '100%', borderRadius: '10px' }} />
        </div>
      </div>

      <div style={{ marginTop: '40px', textAlign: 'center' }}>
        <h2>Síguenos en Redes Sociales</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <img src="https://picsum.photos/seed/facebook/100/100" alt="Facebook" style={{ borderRadius: '50%' }} />
          <img src="https://picsum.photos/seed/instagram/100/100" alt="Instagram" style={{ borderRadius: '50%' }} />
          <img src="https://picsum.photos/seed/twitter/100/100" alt="Twitter" style={{ borderRadius: '50%' }} />
        </div>
      </div>
    </div>
  );
};

export default Contact;