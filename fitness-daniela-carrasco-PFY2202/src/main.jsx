import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { PlanProvider } from './context/PlanContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <HashRouter>
    <PlanProvider>
      <App />
    </PlanProvider>
  </HashRouter>
);
