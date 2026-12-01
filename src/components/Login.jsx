import { useState } from "react";
import { useAuth } from "../context/AuthContext";

//tela de login e de criacao de conta. Alterna entre os dois modos
function Login() {
  const { entrar, cadastrar } = useAuth();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", senha: "", confirmar: "" });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  function alterarCampo(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function alternar() {
    setModoCadastro(!modoCadastro);
    setErro("");
  }

  async function enviar(e) {
    e.preventDefault();
    setErro("");
    if (modoCadastro && form.senha !== form.confirmar) {
      setErro("As senhas nao conferem.");
      return;
    }
    setEnviando(true);
    try {
      if (modoCadastro) await cadastrar({ nome: form.nome, email: form.email, senha: form.senha });
      else await entrar(form.email, form.senha);
      //ao dar certo o AuthContext atualiza o usuario e o App troca para as telas internas
    } catch (e) {
      setErro(e.message);
      setEnviando(false);
    }
  }

  return (
    <section className="login-box">
      <h2>{modoCadastro ? "Criar conta" : "Entrar"}</h2>
      {erro && <p className="erro">{erro}</p>}

      <form onSubmit={enviar}>
        {modoCadastro && (
          <input name="nome" placeholder="Nome" value={form.nome} onChange={alterarCampo} required />
        )}
        <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={alterarCampo} required />
        <input
          name="senha"
          type="password"
          placeholder="Senha"
          value={form.senha}
          onChange={alterarCampo}
          minLength={6}
          required
          autoComplete={modoCadastro ? "new-password" : "current-password"}
        />
        {modoCadastro && (
          <input
            name="confirmar"
            type="password"
            placeholder="Confirmar senha"
            value={form.confirmar}
            onChange={alterarCampo}
            minLength={6}
            required
            autoComplete="new-password"
          />
        )}
        <button type="submit" disabled={enviando}>
          {enviando ? "Aguarde..." : modoCadastro ? "Cadastrar" : "Entrar"}
        </button>
      </form>

      <p className="troca-modo">
        {modoCadastro ? "Ja tem conta?" : "Ainda nao tem conta?"}{" "}
        <button type="button" className="link" onClick={alternar}>
          {modoCadastro ? "Entrar" : "Criar conta"}
        </button>
      </p>
    </section>
  );
}

export default Login;
