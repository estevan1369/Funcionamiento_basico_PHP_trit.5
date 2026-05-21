import { createContext, useContext, useState, useEffect } from 'react';

const MotoContext = createContext();

const datosIniciales = [
  { id: 1, marca: 'Yamaha', modelo: 'XTZ 250', cilindraje: 250, tipo: 'Doble propósito', precio: 18900000, imagen: 'https://placehold.co/300x200' },
  { id: 2, marca: 'Honda', modelo: 'CB 190', cilindraje: 190, tipo: 'Ciudad', precio: 12500000, imagen: 'https://placehold.co/300x200' },
  { id: 3, marca: 'KTM', modelo: '390 Duke', cilindraje: 390, tipo: 'Alto cilindraje', precio: 28900000, imagen: 'https://placehold.co/300x200' },
  { id: 4, marca: 'Suzuki', modelo: 'GN 125', cilindraje: 125, tipo: 'Bajo cilindraje', precio: 7800000, imagen: 'https://placehold.co/300x200' },
];

export const MotoProvider = ({ children }) => {
  const [motos, setMotos] = useState(() => {
    const guardadas = localStorage.getItem('motos');
    return guardadas ? JSON.parse(guardadas) : datosIniciales;
  });

  useEffect(() => {
    localStorage.setItem('motos', JSON.stringify(motos));
  }, [motos]);

  const agregarMoto = (nueva) => {
    setMotos([...motos, { ...nueva, id: Date.now() }]);
  };

  const editarMoto = (id, actualizada) => {
    setMotos(motos.map(m => m.id === id ? { ...m, ...actualizada } : m));
  };

  const eliminarMoto = (id) => {
    setMotos(motos.filter(m => m.id !== id));
  };

  return (
    <MotoContext.Provider value={{ motos, agregarMoto, editarMoto, eliminarMoto }}>
      {children}
    </MotoContext.Provider>
  );
};

export const useMotos = () => useContext(MotoContext);