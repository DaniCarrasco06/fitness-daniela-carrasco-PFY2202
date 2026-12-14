import { usePlan } from '../context/PlanContext.jsx';

export default function MiPlan() {
  const { plan, alternar, quitar } = usePlan();
  const hechos = plan.filter((x) => x.hecho);
  const calorias = hechos.reduce((suma, x) => suma + x.calorias, 0);

  if (!plan.length) return <p>Tu plan está vacío.</p>;

  return (
    <>
      <h1>Mi plan</h1>
      <p>Completados: {hechos.length} de {plan.length} · {calorias} kcal quemadas</p>
      <progress value={hechos.length} max={plan.length} aria-label="Progreso" />
      <ul>
        {plan.map((x) => (
          <li key={x.uid} className="tarjeta">
            <label>
              <input type="checkbox" checked={x.hecho} onChange={() => alternar(x.uid)} />{' '}
              {x.dia}: {x.titulo}
            </label>{' '}
            <button type="button" onClick={() => quitar(x.uid)}>Quitar</button>
          </li>
        ))}
      </ul>
    </>
  );
}
