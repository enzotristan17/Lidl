import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Carrito from './pages/Carrito';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';
import Replenishment from './pages/Replenishment';

const CarritoContext = createContext();
const AuthContext = createContext();

export const useCarrito = () => useContext(CarritoContext);
export const useAuth = () => useContext(AuthContext);

const STORAGE_USER_KEY = 'smartstock-current-user';
const STORAGE_USERS_KEY = 'smartstock-user-list';

const loadCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USER_KEY)) || null;
  } catch {
    return null;
  }
};

const loadUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY)) || [];
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
};

const saveCurrentUser = (user) => {
  if (user) {
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_USER_KEY);
  }
};

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

const App = () => {
  const [carrito, setCarrito] = useState([]);
  const [user, setUser] = useState(loadCurrentUser);

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find((item) => item.nombre === producto.nombre);
      if (existente) {
        return prev.map((item) =>
          item.nombre === producto.nombre
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const removerDelCarrito = (nombre) => {
    setCarrito((prev) => prev.filter((item) => item.nombre !== nombre));
  };

  const register = ({ name, email, password }) => {
    if (!name || !email || !password) {
      return { success: false, error: 'Completa todos los campos.' };
    }

    const users = loadUsers();
    if (users.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'El email ya está registrado.' };
    }

    const newUser = { name, email: email.toLowerCase(), password };
    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);
    saveCurrentUser(newUser);
    setUser(newUser);
    return { success: true };
  };

  const login = ({ email, password }) => {
    if (!email || !password) {
      return { success: false, error: 'Completa todos los campos.' };
    }

    const users = loadUsers();
    const found = users.find(
      (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password
    );

    if (!found) {
      return { success: false, error: 'Credenciales inválidas. Verifica email y contraseña.' };
    }

    saveCurrentUser(found);
    setUser(found);
    return { success: true };
  };

  const logout = () => {
    saveCurrentUser(null);
    setUser(null);
    window.location.href = '/';
  };

  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      <CarritoContext.Provider value={{ carrito, agregarAlCarrito, removerDelCarrito }}>
        <Router>
          <div className="app-shell">
            <header className="top-nav">
              <div className="brand">
                <span>SmartStock</span>
                <span className="brand-accent">AI</span>
              </div>

              <nav className="nav-links">
                <a href="#inicio">Inicio</a>
                <a href="#features">Características</a>
                <a href="#contact">Contacto</a>
                {user ? <Link to="/dashboard">Panel</Link> : <Link to="/login">Iniciar sesión</Link>}
                {!user && <Link to="/register">Registrarse</Link>}
              </nav>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {user && <span style={{ color: '#102341', fontWeight: 600 }}>Hola, {user.name}</span>}
                {user ? (
                  <button className="btn btn-secondary" onClick={logout} style={{ marginLeft: '8px' }}>
                    Cerrar sesión
                  </button>
                ) : (
                  <a href="#demo" className="btn btn-primary nav-demo">
                    Solicitar demo
                  </a>
                )}
              </div>
            </header>

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/analysis" element={<ProtectedRoute><Analysis /></ProtectedRoute>} />
              <Route path="/replenishment" element={<ProtectedRoute><Replenishment /></ProtectedRoute>} />
            </Routes>
          </div>
        </Router>
      </CarritoContext.Provider>
    </AuthContext.Provider>
  );
};

export default App;
