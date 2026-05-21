import { useState } from 'react';
import { useMotos } from '../context/MotoContext';
import { useAuth } from '../context/AuthContext';

const Motos = () => {
  const { motos, agregarMoto, editarMoto, eliminarMoto } = useMotos();
  const { user } = useAuth();
  const [editandoId, setEditandoId] = useState(null);
  const [form, setForm] = useState({ marca: '', modelo: '', cilindraje: '', tipo: '', precio: '', imagen: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const datos = { ...form, cilindraje: Number(form.cilindraje), precio: Number(form.precio), imagen: form.imagen || 'https://placehold.co/300x200' };
    if (editandoId) {
      editarMoto(editandoId, datos);
      setEditandoId(null);
    } else {
      agregarMoto(datos);
    }
    setForm({ marca: '', modelo: '', cilindraje: '', tipo: '', precio: '', imagen: '' });
  };

  const handleEdit = (moto) => {
    setEditandoId(moto.id);
    setForm(moto);
  };

  return (
    <div>
      <h2>Gestión de Motos</h2>
      <div className="crud-form">
        <form onSubmit={handleSubmit}>
          <input name="marca" placeholder="Marca" value={form.marca} onChange={handleChange} required />
          <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={handleChange} required />
          <input name="cilindraje" type="number" placeholder="Cilindraje (cc)" value={form.cilindraje} onChange={handleChange} required />
          <input name="tipo" placeholder="Tipo" value={form.tipo} onChange={handleChange} required />
          <input name="precio" type="number" placeholder="Precio" value={form.precio} onChange={handleChange} required />
          <input name="imagen" placeholder="URL imagen" value={form.imagen} onChange={handleChange} />
          <button type="submit">{editandoId ? 'Actualizar' : 'Agregar'}</button>
          {editandoId && <button type="button" onClick={() => { setEditandoId(null); setForm({ marca: '', modelo: '', cilindraje: '', tipo: '', precio: '', imagen: '' }); }}>Cancelar</button>}
        </form>
      </div>
      <div className="lista-motos">
        {motos.map(m => (
          <div key={m.id} className="moto-item">
            <span><strong>{m.marca} {m.modelo}</strong> - {m.cilindraje}cc - ${m.precio.toLocaleString()}</span>
            <div>
              <button className="btn-editar" onClick={() => handleEdit(m)}>✏️</button>
              <button className="btn-eliminar" onClick={() => eliminarMoto(m.id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Motos;