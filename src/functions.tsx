import { useState } from 'react'

export const Contador = () => {
const [count, setCount] = useState(0);
const [mostrarDiv, setMostrarDiv] = useState(false);
const [isActivo, setIsActivo] = useState(false);

  const Incremento = () => {
    if (count<10){
        setCount((count) => count + 1)
    }
    if(count === 10){
        setMostrarDiv(!mostrarDiv);
        setIsActivo(!isActivo);
    }
  };

    const Decremento = () => {
    if (count>=1){
        setCount((count) => count - 1)
    }
    if(count===10){
        setIsActivo(!isActivo);
        setMostrarDiv(!mostrarDiv);
    }

  };

  return (
    
    <div style={{ flexDirection: 'column',display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
    <div>
    <label >El valor acutual es {count}</label>
    </div>
    <br />

    <div style={{ padding: '20px', display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
    <button disabled={isActivo}  onClick={Incremento}>
      +
    </button>

    <button onClick={Decremento}>
      -
    </button>
  
    </div>
      {mostrarDiv && <div style={{ padding: '20px' }}>
          Haz llegado al limite!
        </div>}
    </div>

  );

}