import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../App';

const products = [
  { sku: 'LTC-001', name: 'Leche entera', stock: 48, forecast: '68', status: 'Reponer pronto' },
  { sku: 'CRM-012', name: 'Crema para café', stock: 22, forecast: '35', status: 'Reponer' },
  { sku: 'ARZ-009', name: 'Arroz integral', stock: 112, forecast: '94', status: 'Ok' },
  { sku: 'JUG-004', name: 'Jugo natural', stock: 17, forecast: '44', status: 'Reponer' },
];

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <main style={{ minHeight: '100vh', padding: '64px 24px', background: '#f3f6ff' }}>
      <section style={{ maxWidth: '1120px', margin: '0 auto', display: 'grid', gap: '30px' }}>
        <div style={{ background: '#fff', padding: '42px', borderRadius: '32px', boxShadow: '0 30px 80px rgba(18, 35, 63, 0.08)' }}>
          <span style={{ display: 'inline-block', marginBottom: '14px', color: '#f9b200', fontWeight: 700 }}>Panel de gestión</span>
          <h1 style={{ marginBottom: '18px', color: '#12233f' }}>Hola, {user?.name}</h1>
          <p style={{ color: '#57627d', lineHeight: 1.8 }}>
            Estás en el centro de control de SmartStock AI. Aquí puedes revisar niveles de stock, pronósticos de demanda y activar reposiciones automáticas.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '22px' }}>
          <div style={{ background: '#fff', borderRadius: '28px', padding: '28px', border: '1px solid rgba(18, 35, 63, 0.08)' }}>
            <h2 style={{ marginBottom: '12px' }}>Inventario disponible</h2>
            <p style={{ color: '#57627d', lineHeight: 1.8 }}>Consulta los productos que requieren atención inmediata y los que están estables.</p>
            <div style={{ display: 'grid', gap: '16px', marginTop: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#f8f9ff', borderRadius: '20px' }}>
                <div>
                  <p style={{ margin: 0, color: '#57627d' }}>Productos críticos</p>
                  <strong style={{ fontSize: '1.45rem', color: '#12233f' }}>2</strong>
                </div>
                <span style={{ color: '#d48800', fontWeight: 700 }}>Alerta</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#f8f9ff', borderRadius: '20px' }}>
                <div>
                  <p style={{ margin: 0, color: '#57627d' }}>Pedidos recomendados</p>
                  <strong style={{ fontSize: '1.45rem', color: '#12233f' }}>4</strong>
                </div>
                <span style={{ color: '#2d7d46', fontWeight: 700 }}>Listo</span>
              </div>
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: '28px', padding: '28px', border: '1px solid rgba(18, 35, 63, 0.08)' }}>
            <h2 style={{ marginBottom: '12px' }}>Tendencia de demanda</h2>
            <p style={{ color: '#57627d', lineHeight: 1.8 }}>El modelo predice mayor consumo en los próximos 7 días para los productos señalados.</p>
            <div style={{ marginTop: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: '#f8f9ff', borderRadius: '20px' }}>
                <span style={{ color: '#12233f', fontWeight: 700 }}>+28%</span>
                <span style={{ color: '#57627d' }}>Demanda total estimada</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: '#fff', borderRadius: '32px', padding: '32px', boxShadow: '0 25px 70px rgba(18, 35, 63, 0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '18px', alignItems: 'center', marginBottom: '22px' }}>
            <div>
              <h2 style={{ margin: 0, color: '#12233f' }}>Resumen de inventario</h2>
              <p style={{ margin: '8px 0 0', color: '#57627d' }}>Productos con estado, stock actual y pronóstico de necesidad.</p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/analysis" className="btn btn-secondary">Ver análisis</Link>
              <Link to="/replenishment" className="btn btn-primary">Iniciar reposición</Link>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(18, 35, 63, 0.12)' }}>
                  <th style={{ padding: '16px 12px', color: '#57627d' }}>SKU</th>
                  <th style={{ padding: '16px 12px', color: '#57627d' }}>Producto</th>
                  <th style={{ padding: '16px 12px', color: '#57627d' }}>Stock actual</th>
                  <th style={{ padding: '16px 12px', color: '#57627d' }}>Pronóstico</th>
                  <th style={{ padding: '16px 12px', color: '#57627d' }}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.sku} style={{ borderBottom: '1px solid rgba(18, 35, 63, 0.08)' }}>
                    <td style={{ padding: '16px 12px', color: '#12233f' }}>{product.sku}</td>
                    <td style={{ padding: '16px 12px', color: '#12233f' }}>{product.name}</td>
                    <td style={{ padding: '16px 12px', color: '#12233f' }}>{product.stock} uds</td>
                    <td style={{ padding: '16px 12px', color: '#2d7d46' }}>{product.forecast} uds</td>
                    <td style={{ padding: '16px 12px', color: product.status === 'Ok' ? '#2d7d46' : '#d48800', fontWeight: 700 }}>{product.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
