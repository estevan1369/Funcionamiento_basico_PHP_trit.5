import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Bienvenido, {user?.name} ({user?.role})</p>
    </div>
  );
};
export default Dashboard;