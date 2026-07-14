import { useState } from "react";

function Interruptor() {
  const [ligado, setLigado] = useState(false);

  return (
    <>
      <p>{ligado ? "Ligado" : "Desligado"}</p>

      <button onClick={() => setLigado(!ligado)}>
        Alternar
      </button>
    </>
  );
}

export default Interruptor;