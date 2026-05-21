import { Home, Users, Bike, BarChart3, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>Motos Admin</h2>
      </div>
      <nav>
        <p className="section-title">Principal</p>
        <Link to="/admin/dashboard"><Home size={20} /> Dashboard</Link>
        <p className="section-title">Gestión</p>
        <Link to="/admin/motos"><Bike size={20} /> Motos</Link>
        <Link to="/admin/usuarios"><Users size={20} /> Usuarios</Link>
        <p className="section-title">Reportes</p>
        <Link to="/admin/reportes"><BarChart3 size={20} /> Reportes</Link>
        <p className="section-title">Configuración</p>
        <Link to="/admin/config"><Settings size={20} /> Configuración</Link>
      </nav>
      <button className="logout" onClick={handleLogout}><LogOut size={20} /> Cerrar sesión</button>
    </aside>
  );
};

export default Sidebar;