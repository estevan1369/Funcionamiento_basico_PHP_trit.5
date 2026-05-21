import { Link } from 'react-router-dom';
import './CardMoto.css'; // crearemos este archivo

const CardMoto = ({ moto }) => {
  return (
    <div className="card-moto">
      <img src={moto.imagen} alt={moto.modelo} className="card-moto-img" />
      <div className="card-moto-content">
        <h3>{moto.marca} {moto.modelo}</h3>
        <p>Cilindraje: {moto.cilindraje} cc</p>
        <p>Tipo: {moto.tipo}</p>
        <p className="precio">${moto.precio.toLocaleString()}</p>
        <Link to={`/moto/${moto.id}`}>
          <button className="btn-detalle">Ver detalle</button>
        </Link>
      </div>
    </div>
  );
};

export default CardMoto;