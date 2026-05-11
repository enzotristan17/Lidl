import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../App';

const Home = () => {
  const { user } = useAuth();

  return (
    <main className="home-page">
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <span className="eyebrow">SmartStock AI</span>
          <h1>Optimiza tu inventario con Inteligencia Artificial</h1>
          <p>
            Predicción inteligente de demanda para evitar roturas de stock y reducir pérdidas en supermercados y retail.
            SmartStock AI analiza datos históricos, promociones y comportamiento de clientes para generar recomendaciones automáticas de reposición.
          </p>

          <div className="hero-actions">
            <a href="#demo" className="btn btn-primary">Solicitar demo</a>
            {user ? (
              <Link to="/dashboard" className="btn btn-secondary">Ir al panel</Link>
            ) : (
              <Link to="/login" className="btn btn-secondary">Iniciar sesión</Link>
            )}
          </div>

          <div className="hero-metrics">
            <div className="metric-card">
              <strong>+30%</strong>
              <span>Mejora en predicción de demanda</span>
            </div>
            <div className="metric-card">
              <strong>120</strong>
              <span>Unidades ajustadas automáticamente</span>
            </div>
            <div className="metric-card">
              <strong>14 días</strong>
              <span>Prueba gratuita disponible</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-panel">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
              alt="Dashboard de inventario"
            />
            <div className="visual-banner">
              <h3>AI Inventory Automation</h3>
              <p>Detecta estanterías vacías en tiempo real y activa reposiciones automáticas desde el sistema.</p>
              <div className="visual-keypoint">
                <span className="badge">120</span>
                <div>
                  <p>Unidades en stock</p>
                  <p className="small">Recomendado: 200</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="features-card-group">
          <div className="features-copy">
            <span className="eyebrow">Gestión Predictiva de Inventarios</span>
            <h2>SmartStock AI predice la demanda y automatiza la reposición para que nunca falte nada.</h2>
            <p>
              La plataforma combina datos históricos, estacionalidad, promociones y comportamiento de clientes para estimar las unidades que se venderán en cada tienda.
              Con esta información, genera recomendaciones automáticas que reducen stock sobrante y evitan quiebres.
            </p>

            <div className="benefit-list">
              <div className="benefit-card">
                <strong>Ahorro de tiempo</strong>
                <p>Automatiza el análisis y la reposición de inventario de forma inteligente.</p>
              </div>
              <div className="benefit-card">
                <strong>Automatización</strong>
                <p>Detecta estanterías vacías en tiempo real y activa la reposición automáticamente.</p>
              </div>
              <div className="benefit-card">
                <strong>Mejor soporte al cliente</strong>
                <p>Evita roturas de stock y mejora la experiencia de compra en tienda.</p>
              </div>
            </div>
          </div>

          <aside className="visual-feature-card">
            <h3>Recomendaciones automáticas</h3>
            <p>
              Nuestro asistente inteligente calcula la cantidad correcta de producto para cada tienda y momento del año, evitando exceso o falta de stock.
            </p>
            <ul>
              <li>Predicción de demanda por producto y tienda</li>
              <li>Reposición automática en tiempo real</li>
              <li>Alerta de estanterías vacías</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="cta-section" id="demo">
        <div className="cta-card">
          <div>
            <span className="eyebrow">Solicita tu demo</span>
            <h2>Comienza a optimizar inventario hoy mismo</h2>
            <p>Transforma tu operación de retail con un asistente que mantiene tus estantes llenos y tus pérdidas bajo control.</p>
          </div>
          <a href="mailto:demo@smartstock.ai" className="btn btn-primary">Solicitar demo</a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-card">
          <div>
            <h3>¿Tienes preguntas?</h3>
            <p>Contáctanos y te ayudamos a integrar SmartStock AI con tu sistema de inventario y visión artificial.</p>
          </div>
          <a href="mailto:contacto@smartstock.ai" className="btn btn-secondary">Contacto</a>
        </div>
      </section>
    </main>
  );
};

export default Home;
