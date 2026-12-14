import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { obtenerDetalle, obtenerEntrenamientos } from '../services/api.jsx';
import { usePlan } from '../context/PlanContext.jsx';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export default function Detalle() {
  const id = Number(useParams().id);
  const { registrar } = usePlan();
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');
  const [dia, setDia] = useState(DIAS[0]);
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    Promise.all([obtenerEntrenamientos(), obtenerDetalle(id)])
      .then(([lista, detalle]) => {
        const base = lista.find((x) => x.id === id);
        if (base && detalle) setDatos({ base, detalle });
        else setError('El entrenamiento no existe.');
      })
      .catch(() => setError('No se pudo cargar el detalle.'));
  }, [id]);

  if (error) return <p role="alert">{error}</p>;
  if (!datos) return <p role="status">Cargando…</p>;

  const { base, detalle } = datos;
  const agregar = () => {
    registrar({ ...base, calorias: detalle.calorias }, dia);
    setMensaje(`Agregado a tu plan el ${dia}.`);
  };

  return (
    <article className="tarjeta">
      <h1>{base.titulo}</h1>
      <p>{base.categoria} · {base.duracion} min · {detalle.calorias} kcal</p>
      <h2>Ejercicios</h2>
      <ul>
        {detalle.ejercicios.map((x) => (
          <li key={x.nombre}>{x.nombre}: {x.series} series × {x.repeticiones}</li>
        ))}
      </ul>
      <label>
        Día{' '}
        <select value={dia} onChange={(e) => setDia(e.target.value)}>
          {DIAS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>{' '}
      <button type="button" onClick={agregar}>Agregar a mi plan</button>
      {mensaje && <p role="status">{mensaje}</p>}
    </article>
  );
}
