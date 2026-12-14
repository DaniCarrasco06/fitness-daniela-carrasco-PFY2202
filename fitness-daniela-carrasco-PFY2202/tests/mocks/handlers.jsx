import { http, graphql, HttpResponse } from 'msw';
import entrenamientos from '../../public/api/entrenamientos.json';

export const detalle = {
  calorias: 320,
  ejercicios: [{ nombre: 'Sprint', series: 8, repeticiones: '30 s' }],
};

export const handlers = [
  http.get('http://localhost/api/entrenamientos.json', () => HttpResponse.json(entrenamientos)),
  graphql.query('DetalleEntrenamiento', () => HttpResponse.json({ data: { detalle } })),
];
