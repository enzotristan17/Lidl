import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = register(formData);
    if (!result.success) {
      setError(result.error);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <main style={{ minHeight: '100vh', padding: '60px 24px', background: 'linear-gradient(180deg, #f3f6ff 0%, #ffffff 100%)' }}>
      <section style={{ maxWidth: '520px', margin: '0 auto', background: '#fff', padding: '40px', borderRadius: '32px', boxShadow: '0 30px 80px rgba(18, 35, 63, 0.1)' }}>
        <h1 style={{ marginBottom: '18px', color: '#12233f' }}>Registrarse</h1>
        <p style={{ color: '#57627d', marginBottom: '30px' }}>Crea tu cuenta en SmartStock AI para empezar a optimizar el inventario de tus tiendas.</p>

        {error && <div style={{ marginBottom: '20px', color: '#b03030' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '18px' }}>
          <label style={{ display: 'grid', gap: '8px', color: '#12233f' }}>
            Nombre completo
            <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '14px 16px', borderRadius: '16px', border: '1px solid rgba(18, 35, 63, 0.12)', fontSize: '1rem' }} />
          </label>
          <label style={{ display: 'grid', gap: '8px', color: '#12233f' }}>
            Email
            <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '14px 16px', borderRadius: '16px', border: '1px solid rgba(18, 35, 63, 0.12)', fontSize: '1rem' }} />
          </label>
          <label style={{ display: 'grid', gap: '8px', color: '#12233f' }}>
            Contraseña
            <input type="password" name="password" value={formData.password} onChange={handleChange} required style={{ width: '100%', padding: '14px 16px', borderRadius: '16px', border: '1px solid rgba(18, 35, 63, 0.12)', fontSize: '1rem' }} />
          </label>
          <button type="submit" className="btn btn-primary">Crear cuenta</button>
        </form>

        <p style={{ marginTop: '24px', color: '#57627d' }}>
          ¿Ya tienes cuenta? <Link to="/login" style={{ color: '#f9b200', fontWeight: 700 }}>Inicia sesión</Link>.
        </p>
      </section>
    </main>
  );
};

export default Register;
