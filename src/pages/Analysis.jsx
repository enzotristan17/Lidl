import React from 'react';
import { Link } from 'react-router-dom';

const Analysis = () => {
  return (
    <main style={{ minHeight: '100vh', padding: '64px 24px', background: '#f3f6ff' }}>
      <section style={{ maxWidth: '1120px', margin: '0 auto', display: 'grid', gap: '30px' }}>
        <div style={{ background: '#fff', padding: '42px', borderRadius: '32px', boxShadow: '0 30px 80px rgba(18, 35, 63, 0.08)' }}>
          <span style={{ display: 'inline-block', marginBottom: '14px', color: '#f9b200', fontWeight: 700 }}>Análisis inteligente</span>
          <h1 style={{ marginBottom: '18px', color: '#12233f' }}>Resumen de análisis de demanda</h1>
          <p style={{ color: '#57627d', lineHeight: 1.8 }}>
            Visualiza las predicciones de SmartStock AI para los productos clave y descubre las oportunidades de optimización de inventario.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '22px' }}>
          <div style={{ background: '#fff', borderRadius: '28px', padding: '28px', border: '1px solid rgba(18, 35, 63, 0.08)' }}>
            <h2 style={{ marginBottom: '14px' }}>Pronóstico semanal</h2>
            <p style={{ color: '#57627d', lineHeight: 1.75 }}>La demanda está proyectada a subir un 28% en productos frescos y lácteos durante los próximos 7 días.</p>
            <div style={{ marginTop: '18px', background: '#f8f9ff', borderRadius: '20px', padding: '20px' }}>
              <strong style={{ color: '#12233f' }}>Mejor oportunidad:</strong>
              <p style={{ color: '#57627d', marginTop: '10px' }}>Incrementar stock de Leche entera y Jugo natural para cubrir la demanda estimada.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <div style={{ background: '#fff', borderRadius: '28px', padding: '24px', border: '1px solid rgba(18, 35, 63, 0.08)' }}>
              <h3 style={{ marginBottom: '12px', color: '#12233f' }}>Productos con subida</h3>
              <p style={{ margin: 0, color: '#57627d' }}>Leche entera +18%, Jugo natural +25%, Crema para café +12%.</p>
            </div>
            <div style={{ background: '#fff', borderRadius: '28px', padding: '24px', border: '1px solid rgba(18, 35, 63, 0.08)' }}>
              <h3 style={{ marginBottom: '12px', color: '#12233f' }}>Usuarios activos</h3>
              <p style={{ margin: 0, color: '#57627d' }}>Tu equipo de reposición ha confirmado 6 tiendas con necesidad prioritaria.</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <Link to="/dashboard" className="btn btn-secondary">Volver al panel</Link>
          <Link to="/replenishment" className="btn btn-primary">Ir a reposición</Link>
        </div>
      </section>
    </main>
  );
};

export default Analysis;
