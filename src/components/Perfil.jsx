import { useState } from "react";
import { auth } from "../api";
import { useAuth } from "../context/AuthContext";

//REQUISITO 4: mostra e edita somente os dados do usuario logado 
function Perfil() {
  const { usuario, atualizarUsuario } = useAuth();
  const [form, setForm] = useState({ nome: usuario.nome, email: usuario.email, senhaAtual: "", senha: "" });
  const [erro, setErro] = useState("");
  const [ok, setOk] = useState("");

  function alterarCampo(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function salvar(e) {
    e.preventDefault();
    setErro("");
    setOk("");
    const dados = { nome: form.nome, email: form.email };
    if (form.senha) { //so envia senha se o usuario quiser trocar
      dados.senha = form.senha;
      dados.senhaAtual = form.senhaAtual;
    }
    try {
      atualizarUsuario(await auth.atualizarPerfil(dados));
      setForm({ ...form, senhaAtual: "", senha: "" });
      setOk("Dados atualizados com sucesso.");
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <section>
      <h2>Meu perfil</h2>
      <p>
        Tipo de usuario: <span className={`selo ${usuario.tipo}`}>{usuario.tipo === "admin" ? "Administrador" : "Usuario"}</span>
      </p>
      {erro && <p className="erro">{erro}</p>}
      {ok && <p className="sucesso">{ok}</p>}

      <form onSubmit={salvar}>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={alterarCampo} required />
        <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={alterarCampo} required />
        <input
          name="senhaAtual"
          type="password"
          placeholder="Senha atual (so para trocar a senha)"
          value={form.senhaAtual}
          onChange={alterarCampo}
          required={!!form.senha}
          autoComplete="current-password"
        />
        <input
          name="senha"
          type="password"
          placeholder="Nova senha (opcional)"
          value={form.senha}
          onChange={alterarCampo}
          minLength={6}
          autoComplete="new-password"
        />
        <button type="submit">Salvar alteracoes</button>
      </form>
    </section>
  );
}

export default Perfil;
