import { createContext, useContext, useEffect, useState } from 'react';

const CLAVE = 'fitplan';
const PlanContext = createContext(null);

function cargar() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

export function PlanProvider({ children }) {
  const [plan, setPlan] = useState(cargar);

  useEffect(() => localStorage.setItem(CLAVE, JSON.stringify(plan)), [plan]);

  const registrar = (entrenamiento, dia) =>
    setPlan((p) => [...p, { ...entrenamiento, uid: `${Date.now()}-${p.length}`, dia, hecho: false }]);
  const alternar = (uid) =>
    setPlan((p) => p.map((x) => (x.uid === uid ? { ...x, hecho: !x.hecho } : x)));
  const quitar = (uid) => setPlan((p) => p.filter((x) => x.uid !== uid));

  return (
    <PlanContext.Provider value={{ plan, registrar, alternar, quitar }}>
      {children}
    </PlanContext.Provider>
  );
}

export const usePlan = () => useContext(PlanContext);
