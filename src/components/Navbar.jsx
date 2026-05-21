import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', backgroundColor: '#0f172a', color: 'white' }}>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>🏍️ MotosStore</Link>
        <Link to="/catalogo" style={{ color: 'white', textDecoration: 'none' }}>Catálogo</Link>
        {user?.role === 'admin' && <Link to="/admin/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Panel Admin</Link>}
        {user?.role === 'operativo' && <Link to="/admin/motos" style={{ color: 'white', textDecoration: 'none' }}>Gestionar Motos</Link>}
      </div>
      <div>
        {user ? (
          <>
            <span style={{ marginRight: '1rem' }}>{user.name} ({user.role})</span>
            <button onClick={logout} style={{ background: '#ef4444', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '8px', color: 'white', cursor: 'pointer' }}>Cerrar sesión</button>
          </>
        ) : (
          <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Iniciar sesión</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;