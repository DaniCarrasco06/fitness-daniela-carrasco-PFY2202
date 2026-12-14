import { setupServer } from 'msw/node';
import { handlers } from './handlers.jsx';

export const server = setupServer(...handlers);
