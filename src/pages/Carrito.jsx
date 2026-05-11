import React from 'react';
import { useCarrito } from '../App';

const Carrito = () => {
  const { carrito, removerDelCarrito } = useCarrito();

  const total = carrito.reduce((sum, item) => sum + parseFloat(item.precio.replace('€', '').replace('/kg', '')) * item.cantidad, 0).toFixed(2);

  return (
    <div style={{ backgroundColor: '#FFD700', color: '#0050A0', padding: '20px', minHeight: '100vh' }}>
      <h1>Tu Carrito</h1>
      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <div>
          {carrito.map((item, index) => (
            <div key={index} style={{ backgroundColor: '#0050A0', color: '#FFD700', padding: '15px', margin: '10px 0', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3>{item.nombre}</h3>
                <p>Cantidad: {item.cantidad}</p>
                <p>Precio: {item.precio}</p>
              </div>
              <button onClick={() => removerDelCarrito(item.nombre)} style={{ backgroundColor: '#FFD700', color: '#0050A0', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>Remover</button>
            </div>
          ))}
          <h2>Total: {total}€</h2>
          <button style={{ backgroundColor: '#0050A0', color: '#FFD700', border: 'none', padding: '10px 20px', fontSize: '16px', borderRadius: '5px' }}>Proceder al Pago</button>
        </div>
      )}
    </div>
  );
};

export default Carrito;