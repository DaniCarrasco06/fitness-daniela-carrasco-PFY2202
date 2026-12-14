import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { obtenerEntrenamientos } from '../services/api.jsx';

export default function Entrenamientos() {
  const [lista, setLista] = useState(null);
  const [error, setError] = useState(false);
  const [categoria, setCategoria] = useState('Todas');

  useEffect(() => {
    obtenerEntrenamientos().then(setLista).catch(() => setError(true));
  }, []);

  if (error) return <p role="alert">No se pudieron cargar los entrenamientos.</p>;
  if (!lista) return <p role="status">Cargando…</p>;

  const categorias = ['Todas', ...new Set(lista.map((x) => x.categoria))];
  const visibles = lista.filter((x) => categoria === 'Todas' || x.categoria === categoria);

  return (
    <>
      <h1>Entrenamientos</h1>
      <label>
        Categoría{' '}
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          {categorias.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <ul className="grilla">
        {visibles.map((x) => (
          <li key={x.id} className="tarjeta">
            <h2><Link to={`/entrenamientos/${x.id}`}>{x.titulo}</Link></h2>
            <p>{x.categoria} · {x.duracion} min</p>
          </li>
        ))}
      </ul>
    </>
  );
}
