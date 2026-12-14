import { NavLink, Route, Routes } from 'react-router-dom';
import Entrenamientos from './pages/Entrenamientos.jsx';
import Detalle from './pages/Detalle.jsx';
import MiPlan from './pages/MiPlan.jsx';

export default function App() {
  return (
    <>
      <nav>
        <strong>FitPlan</strong>
        <NavLink to="/">Entrenamientos</NavLink>
        <NavLink to="/plan">Mi plan</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Entrenamientos />} />
          <Route path="/entrenamientos/:id" element={<Detalle />} />
          <Route path="/plan" element={<MiPlan />} />
        </Routes>
      </main>
    </>
  );
}
