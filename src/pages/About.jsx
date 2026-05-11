import React from 'react';

const About = () => {
  return (
    <div style={{ backgroundColor: '#FFD700', color: '#0050A0', padding: '20px', minHeight: '100vh' }}>
      <h1>Sobre Lidl</h1>
      <img src="https://picsum.photos/seed/historia/600/300" alt="Historia de Lidl" style={{ width: '100%', maxWidth: '600px', margin: '20px 0', borderRadius: '10px' }} />
      <p>Lidl es una cadena de supermercados alemana fundada en 1973. Nos comprometemos con ofrecer productos frescos y de calidad a precios competitivos.</p>

      <h2>Nuestra Historia</h2>
      <p>Desde nuestros humildes comienzos en Alemania, hemos crecido para convertirnos en una de las cadenas de supermercados más grandes de Europa, con más de 12,000 tiendas en 32 países.</p>
      <img src="https://picsum.photos/seed/tiendas/400/200" alt="Tiendas Lidl" style={{ width: '100%', maxWidth: '400px', margin: '20px 0', borderRadius: '10px' }} />

      <h2>Nuestros Valores</h2>
      <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
        <li>Calidad y frescura en todos nuestros productos</li>
        <li>Precios bajos y accesibles para todos</li>
        <li>Compromiso con el medio ambiente</li>
        <li>Apoyo a la comunidad local</li>
      </ul>

      <h2>Nuestro Equipo</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        <div style={{ backgroundColor: '#0050A0', color: '#FFD700', padding: '15px', borderRadius: '10px', textAlign: 'center', width: '200px' }}>
          <img src="https://picsum.photos/seed/ceo/150/150" alt="CEO" style={{ width: '100%', borderRadius: '50%', marginBottom: '10px' }} />
          <h3>Juan Pérez</h3>
          <p>Director Ejecutivo</p>
        </div>
        <div style={{ backgroundColor: '#0050A0', color: '#FFD700', padding: '15px', borderRadius: '10px', textAlign: 'center', width: '200px' }}>
          <img src="https://picsum.photos/seed/gerente/150/150" alt="Gerente" style={{ width: '100%', borderRadius: '50%', marginBottom: '10px' }} />
          <h3>María García</h3>
          <p>Gerente de Operaciones</p>
        </div>
      </div>

      <button style={{ backgroundColor: '#0050A0', color: '#FFD700', border: 'none', padding: '10px 20px', fontSize: '16px', marginTop: '20px', borderRadius: '5px' }}>
        Conoce Más
      </button>
    </div>
  );
};

export default About;