import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MotoProvider } from './context/MotoContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Catalogo from './pages/Catalogo';
import MotoDetalle from './pages/MotoDetalle';
import Dashboard from './pages/Dashboard';
import Motos from './pages/Motos';
import Usuarios from './pages/Usuarios';
import Reportes from './pages/Reportes';
import './styles/App.css';

// Layout para el área administrativa (con sidebar)
const AdminLayout = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role !== 'admin' && user.role !== 'operativo') return <Navigate to="/catalogo" />;
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="dashboard" element={user.role === 'admin' ? <Dashboard /> : <Navigate to="/admin/motos" />} />
          <Route path="motos" element={<Motos />} />
          <Route path="usuarios" element={user.role === 'admin' ? <Usuarios /> : <Navigate to="/admin/motos" />} />
          <Route path="reportes" element={user.role === 'admin' ? <Reportes /> : <Navigate to="/admin/motos" />} />
          <Route path="*" element={<Navigate to="/admin/dashboard" />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <MotoProvider>
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/moto/:id" element={<MotoDetalle />} />
            <Route path="/admin/*" element={<AdminLayout />} />
            <Route path="/" element={<Navigate to="/catalogo" />} />
          </Routes>
        </MotoProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;