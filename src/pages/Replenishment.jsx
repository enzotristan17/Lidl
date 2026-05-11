import React from 'react';
import { Link } from 'react-router-dom';

const orders = [
  { product: 'Leche entera', quantity: 120, due: '24h' },
  { product: 'Crema para café', quantity: 80, due: '48h' },
  { product: 'Jugo natural', quantity: 65, due: '24h' },
];

const Replenishment = () => {
  return (
    <main style={{ minHeight: '100vh', padding: '64px 24px', background: '#f3f6ff' }}>
      <section style={{ maxWidth: '1120px', margin: '0 auto', display: 'grid', gap: '30px' }}>
        <div style={{ background: '#fff', padding: '42px', borderRadius: '32px', boxShadow: '0 30px 80px rgba(18, 35, 63, 0.08)' }}>
          <span style={{ display: 'inline-block', marginBottom: '14px', color: '#f9b200', fontWeight: 700 }}>Reposición automática</span>
          <h1 style={{ marginBottom: '18px', color: '#12233f' }}>Órdenes recomendadas</h1>
          <p style={{ color: '#57627d', lineHeight: 1.8 }}>
            SmartStock AI sugiere estos pedidos para evitar roturas de stock y mantener el flujo de inventario en la tienda.
          </p>
        </div>

        <div style={{ background: '#fff', borderRadius: '32px', padding: '32px', boxShadow: '0 25px 70px rgba(18, 35, 63, 0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h2 style={{ margin: 0, color: '#12233f' }}>Solicitudes de reposición</h2>
              <p style={{ margin: '10px 0 0', color: '#57627d' }}>Confirma los pedidos y envía las órdenes a tu almacén o proveedor.</p>
            </div>
            <Link to="/dashboard" className="btn btn-secondary">Volver al panel</Link>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '720px' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(18, 35, 63, 0.12)' }}>
                  <th style={{ padding: '16px 12px', color: '#57627d' }}>Producto</th>
                  <th style={{ padding: '16px 12px', color: '#57627d' }}>Cantidad sugerida</th>
                  <th style={{ padding: '16px 12px', color: '#57627d' }}>Prioridad</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.product} style={{ borderBottom: '1px solid rgba(18, 35, 63, 0.08)' }}>
                    <td style={{ padding: '16px 12px', color: '#12233f' }}>{order.product}</td>
                    <td style={{ padding: '16px 12px', color: '#12233f' }}>{order.quantity} uds</td>
                    <td style={{ padding: '16px 12px', color: '#2d7d46', fontWeight: 700 }}>{order.due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '28px', display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary">Confirmar pedidos</button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Replenishment;
