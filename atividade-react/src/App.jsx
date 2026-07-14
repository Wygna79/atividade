import "./App.css";
import Saudacao from "./components/Saudacao";
import Perfil from "./components/Perfil";
import Contador from "./components/Contador";
import Interruptor from "./components/Interruptor";

function App() {
  return (
    <div className="app">

      <div className="titulo">
        <Saudacao />
      </div>

      <div className="card">
        <h2>Perfis</h2>

        <Perfil nome="Maria" />
        <Perfil nome="João" />
      </div>

      <div className="card">
        <h2>Contador</h2>

        <Contador />
      </div>

      <div className="card">
        <h2>Interruptor</h2>

        <Interruptor />
      </div>

    </div>
  );
}

export default App;