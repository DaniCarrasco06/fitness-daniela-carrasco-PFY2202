import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { http, graphql, HttpResponse } from 'msw';
import App from '../src/App.jsx';
import { PlanProvider } from '../src/context/PlanContext.jsx';
import { ejecutarConsulta } from '../src/mock/graphqlServer.jsx';
import { server } from './mocks/server.jsx';

function abrir(ruta = '/') {
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <PlanProvider><App /></PlanProvider>
    </MemoryRouter>
  );
  return userEvent.setup();
}

test('lista y filtra por categoría', async () => {
  const user = abrir();
  await screen.findByText('Trote por intervalos');
  await user.selectOptions(screen.getByLabelText(/Categoría/), 'Fuerza');
  expect(screen.getByText('Fuerza de cuerpo completo')).toBeInTheDocument();
  expect(screen.queryByText('Trote por intervalos')).not.toBeInTheDocument();
});

test('registra, completa y quita un entrenamiento', async () => {
  const user = abrir();
  await user.click(await screen.findByRole('link', { name: 'Trote por intervalos' }));
  expect(await screen.findByText(/Sprint/)).toBeInTheDocument();
  await user.selectOptions(screen.getByLabelText(/Día/), 'Martes');
  await user.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
  expect(screen.getByRole('status')).toHaveTextContent('Martes');
  await user.click(screen.getByRole('link', { name: 'Mi plan' }));
  await user.click(screen.getByRole('checkbox'));
  expect(screen.getByText(/Completados/)).toHaveTextContent('1 de 1 · 320 kcal');
  await user.click(screen.getByRole('button', { name: 'Quitar' }));
  expect(screen.getByText('Tu plan está vacío.')).toBeInTheDocument();
});

test('ignora datos guardados corruptos', () => {
  localStorage.setItem('fitplan', '{mal');
  abrir('/plan');
  expect(screen.getByText('Tu plan está vacío.')).toBeInTheDocument();
});

test.each(['/', '/entrenamientos/1'])('muestra error si falla REST en %s', async (ruta) => {
  server.use(
    http.get('http://localhost/api/entrenamientos.json', () => new HttpResponse(null, { status: 500 }))
  );
  abrir(ruta);
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pud');
});

test('muestra error si falla GraphQL', async () => {
  server.use(
    graphql.query('DetalleEntrenamiento', () => HttpResponse.json({ errors: [{ message: 'x' }] }))
  );
  abrir('/entrenamientos/1');
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo');
});

test('informa un entrenamiento inexistente', async () => {
  abrir('/entrenamientos/99');
  expect(await screen.findByRole('alert')).toHaveTextContent('no existe');
});

test('el esquema GraphQL local responde', async () => {
  const consulta = 'query($id: Int!) { detalle(id: $id) { calorias } }';
  const { data } = await ejecutarConsulta(consulta, { id: 2 });
  expect(data.detalle.calorias).toBe(380);
  expect((await ejecutarConsulta(consulta, { id: 99 })).data.detalle).toBeNull();
});
