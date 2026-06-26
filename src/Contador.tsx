import { useState } from 'react';

export const Contador = () => {
  const [count, setCount] = useState(0);

  // Variables calculadas en cada renderizado (Evitamos estados extra)
  const esLimiteMaximo = count === 10;
  const esLimiteMinimo = count === 0;

  const handleIncrement = () => {
    if (!esLimiteMaximo) {
      setCount((prevCount) => prevCount + 1);
    }
  };

  const handleDecrement = () => {
    if (!esLimiteMinimo) {
      setCount((prevCount) => prevCount - 1);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div>
        <label>El valor actual es {count}</label>
      </div>

      <div style={{ padding: '20px', display: 'flex', gap: '10px' }}>
        <button disabled={esLimiteMaximo} onClick={handleIncrement}>
          +
        </button>
        <button disabled={esLimiteMinimo} onClick={handleDecrement}>
          -
        </button>
      </div>

      {esLimiteMaximo && (
        <div style={{ padding: '20px', color: 'red', fontWeight: 'bold' }}>
          ¡Haz llegado al límite máximo!
        </div>
      )}
      {esLimiteMinimo && (
        <div style={{ padding: '20px', color: 'red', fontWeight: 'bold' }}>
          ¡Haz llegado al límite mínimo!
        </div>
      )}

    </div>
  );
};