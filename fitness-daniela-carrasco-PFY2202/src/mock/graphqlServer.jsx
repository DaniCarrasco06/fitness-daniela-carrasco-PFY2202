import { buildSchema, graphql } from 'graphql';

const schema = buildSchema(`
  type Ejercicio { nombre: String!, series: Int!, repeticiones: String! }
  type Detalle { calorias: Int!, ejercicios: [Ejercicio!]! }
  type Query { detalle(id: Int!): Detalle }
`);

const e = (nombre, series, repeticiones) => ({ nombre, series, repeticiones });

const detalles = {
  1: { calorias: 320, ejercicios: [e('Trote suave', 1, '5 min'), e('Sprint', 8, '30 s'), e('Caminata', 8, '90 s')] },
  2: { calorias: 380, ejercicios: [e('Sentadillas', 4, '12'), e('Flexiones', 3, '10'), e('Peso muerto', 4, '8')] },
  3: { calorias: 90, ejercicios: [e('Gato-vaca', 2, '10'), e('Estiramiento de cadera', 2, '30 s')] },
  4: { calorias: 300, ejercicios: [e('Burpees', 4, '12'), e('Saltos de tijera', 4, '30'), e('Escaladores', 4, '20')] },
};

export const ejecutarConsulta = (query, variables) =>
  graphql({
    schema,
    source: query,
    variableValues: variables,
    rootValue: { detalle: ({ id }) => detalles[id] ?? null },
  });
