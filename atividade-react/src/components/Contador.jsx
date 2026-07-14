import { useState } from "react";
function Contador() {
  const [numero, setNumero] = useState(0);

    return (
        <div className="contador">
            <h2>{numero}</h2>

            <button onClick={() => setNumero(numero + 1)}>
            +1
            </button>
        </div>
    );
}

export default Contador;