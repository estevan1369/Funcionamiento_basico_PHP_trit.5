import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('invitado');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(name || 'Usuario', role);
    if (role === 'admin') navigate('/admin/dashboard');
    else if (role === 'operativo') navigate('/admin/motos');
    else navigate('/catalogo');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Ingreso a MotosStore</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} required />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="invitado">Invitado (solo ver)</option>
            <option value="operativo">Operativo (gestionar motos)</option>
            <option value="admin">Administrador (todo)</option>
          </select>
          <button type="submit">Ingresar</button>
        </form>
      </div>
    </div>
  );
};

export default Login;