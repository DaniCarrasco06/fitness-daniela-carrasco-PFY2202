import { ejecutarConsulta } from '../mock/graphqlServer.jsx';

export async function obtenerEntrenamientos() {
  const respuesta = await fetch(`${import.meta.env.BASE_URL}api/entrenamientos.json`);
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  return respuesta.json();
}

const CONSULTA = `
  query DetalleEntrenamiento($id: Int!) {
    detalle(id: $id) { calorias ejercicios { nombre series repeticiones } }
  }
`;

async function enviar(variables) {
  const url = import.meta.env.VITE_GRAPHQL_URL;
  if (!url) return ejecutarConsulta(CONSULTA, variables);
  const respuesta = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: CONSULTA, variables }),
  });
  return respuesta.json();
}

export async function obtenerDetalle(id) {
  const { data, errors } = await enviar({ id });
  if (errors?.length) throw new Error(errors[0].message);
  return data.detalle;
}
