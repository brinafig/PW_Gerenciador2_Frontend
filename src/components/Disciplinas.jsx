import { useState, useEffect } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import { useAviso } from "../hooks/useAviso";

const vazio = { nome: "", codigo: "", carga_horaria: 60 };

function Disciplinas() {
  const { ehAdmin } = useAuth(); //R5: so administradores veem o botao Excluir
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState(vazio);
  const [editandoId, setEditandoId] = useState(null);
  const [erro, setErro] = useState("");
  const [aviso, avisar] = useAviso(); //mensagem de sucesso (some sozinha)

  async function carregar() {
    try {
      setLista(await api.listar("disciplinas"));
    } catch (e) {
      setErro(e.message);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  function alterarCampo(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function salvar(e) {
    e.preventDefault();
    setErro("");
    avisar("");
    const dados = { ...form, carga_horaria: Number(form.carga_horaria) };
    try {
      if (editandoId) {
        await api.atualizar("disciplinas", editandoId, dados);
        avisar("Disciplina atualizada com sucesso.");
      } else {
        await api.criar("disciplinas", dados);
        avisar("Disciplina cadastrada com sucesso.");
      }
      cancelar();
      carregar();
    } catch (e) {
      setErro(e.message);
    }
  }

  function editar(d) {
    setEditandoId(d.id);
    setForm({ nome: d.nome, codigo: d.codigo, carga_horaria: d.carga_horaria });
  }

  function cancelar() {
    setEditandoId(null);
    setForm(vazio);
  }

  async function excluir(id) {
    if (!window.confirm("Excluir esta disciplina? As matriculas nela tambem serao removidas.")) return;
    const item = lista.find((x) => x.id === id); //guarda antes de excluir para citar o nome no aviso
    setErro("");
    avisar("");
    try {
      await api.excluir("disciplinas", id);
      avisar(item ? `Disciplina "${item.nome}" excluida com sucesso.` : "Disciplina excluida com sucesso."); //AVISO de exclusao
      carregar();
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <section>
      <h2>{editandoId ? "Editar disciplina" : "Nova disciplina"}</h2>
      {erro && <p className="erro">{erro}</p>}
      {aviso && <p className="sucesso" role="status">{aviso}</p>}

      <form onSubmit={salvar}>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={alterarCampo} required />
        <input
          name="codigo"
          placeholder="Codigo (ex: MAT101)"
          value={form.codigo}
          onChange={alterarCampo}
          required
        />
        <input
          name="carga_horaria"
          type="number"
          min="1"
          placeholder="Carga horaria"
          value={form.carga_horaria}
          onChange={alterarCampo}
          required
        />
        <button type="submit">{editandoId ? "Atualizar" : "Cadastrar"}</button>
        {editandoId && (
          <button type="button" className="secundario" onClick={cancelar}>Cancelar </button>
        )}
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Codigo</th>
            <th>Carga horaria</th>
            <th>Acoes</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.nome}</td>
              <td>{d.codigo}</td>
              <td>{d.carga_horaria}h</td>
              <td>
                <button onClick={() => editar(d)}>Editar</button>
                {ehAdmin && <button className="perigo" onClick={() => excluir(d.id)}> Excluir </button>}
              </td>
            </tr>
          ))}
          {lista.length === 0 && (
            <tr>
              <td colSpan="5">Nenhuma disciplina cadastrada.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}

export default Disciplinas;
