import { useMotos } from '../context/MotoContext';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { motos } = useMotos();
  const { user } = useAuth();

  const totalMotos = motos.length;
  const totalValor = motos.reduce((sum, m) => sum + m.precio, 0);
  const tipos = [...new Set(motos.map(m => m.tipo))];

  return (
    <div>
      <header className="header">
        <div>
          <h1>Panel de Administración</h1>
          <p>Bienvenido, {user?.name} ({user?.role})</p>
        </div>
      </header>
      <section className="cards">
        <div className="card"><h3>Motos</h3><h2>{totalMotos}</h2><p>en catálogo</p></div>
        <div className="card"><h3>Valor total</h3><h2>${totalValor.toLocaleString()}</h2><p>inventario</p></div>
        <div className="card"><h3>Tipos</h3><h2>{tipos.length}</h2><p>categorías</p></div>
        <div className="card"><h3>Ventas</h3><h2>0</h2><p>este mes</p></div>
      </section>
      <section className="table-container">
        <h2>Últimas motos agregadas</h2>
        <table>
          <thead><tr><th>Marca</th><th>Modelo</th><th>Precio</th></tr></thead>
          <tbody>
            {motos.slice(-3).reverse().map(m => (
              <tr key={m.id}><td>{m.marca}</td><td>{m.modelo}</td><td>${m.precio.toLocaleString()}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Dashboard;