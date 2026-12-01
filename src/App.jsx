import { useState } from "react";
import Alunos from "./components/Alunos";
import Disciplinas from "./components/Disciplinas";
import Matriculas from "./components/Matriculas";
import Login from "./components/Login";
import Perfil from "./components/Perfil";
import { useAuth } from "./context/AuthContext";

//maestro do frontend. tem função de gerir a navegação entre as telas

function App() {
  const { autenticado, carregando, usuario, sair } = useAuth();
  const [aba, setAba] = useState("alunos"); //memória central da navegação. variável aba valendo "alunos". Sempre que usa o setAba("disciplinas"), o React percebe a mudança e redesenha a tela instantaneamente.

  if (carregando) return <div className="container"><p>Carregando...</p></div>; //enquanto valida o token salvo

  //R2: sem login, o usuario so ve a tela de login/cadastro. Os CRUDs nem sao montados
  if (!autenticado) {
    return (
      <div className="container">
        <header><h1>Gerenciador Escolar</h1></header>
        <main><Login /></main>
      </div>
    );
  }

  return (
    <div className="container">
      <header>
        <h1>Gerenciador Escolar</h1>
        <div className="usuario-barra">
          <span>Ola, {usuario.nome} <span className={`selo ${usuario.tipo}`}>{usuario.tipo === "admin" ? "Administrador" : "Usuario"}</span></span>
          <button className="secundario" onClick={sair}>Sair</button>
        </div>
        <nav>
          <button className={aba === "alunos" ? "ativo" : ""} onClick={() => setAba("alunos")}>Alunos</button> {/*altera a palavra guardad no estado*/}
          <button className={aba === "disciplinas" ? "ativo" : ""} onClick={() => setAba("disciplinas")}>Disciplinas</button>
          <button className={aba === "matriculas" ? "ativo" : ""} onClick={() => setAba("matriculas")}>Matriculas</button>
          <button className={aba === "perfil" ? "ativo" : ""} onClick={() => setAba("perfil")}>Meu perfil</button>
        </nav>
      </header>

      <main>
        {aba === "alunos" && <Alunos />} {/*Se aba for exatamente igual a 'alunos', então desenhe o componente alunos na tela. senão, não desenhe nada*/}
        {aba === "disciplinas" && <Disciplinas />}
        {aba === "matriculas" && <Matriculas />}
        {aba === "perfil" && <Perfil />}
      </main>
    </div>
  );
}

export default App;
