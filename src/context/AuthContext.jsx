import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { auth, token, definirAoNaoAutorizado } from "../api";

//guarda quem esta logado e disponibiliza para qualquer componente (useAuth), sem passar props de um em um
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null); //null = ninguem logado
  const [carregando, setCarregando] = useState(true); //true enquanto valida o token salvo ao abrir o site

  const sair = useCallback(() => {
    token.remover();
    setUsuario(null);
  }, []);

  // se a API devolver 401 em qualquer tela, desloga automaticamente
  useEffect(() => {
    definirAoNaoAutorizado(sair);
  }, [sair]);

  // ao abrir o site: se existe token salvo, confirma com a API que ele ainda e valido
  useEffect(() => {
    if (!token.obter()) {
      setCarregando(false);
      return;
    }
    auth
      .perfil()
      .then(setUsuario)
      .catch(() => token.remover())
      .finally(() => setCarregando(false));
  }, []);

  async function entrar(email, senha) {
    const { token: t, usuario: u } = await auth.login(email, senha);
    token.salvar(t);
    setUsuario(u);
  }

  async function cadastrar(dados) { //cadastra e ja deixa o usuario logado
    const { token: t, usuario: u } = await auth.cadastrar(dados);
    token.salvar(t);
    setUsuario(u);
  }

  const valor = {
    usuario,
    carregando,
    autenticado: !!usuario,
    ehAdmin: usuario?.tipo === "admin", //R5: usado para esconder os botoes de excluir
    entrar,
    cadastrar,
    sair,
    atualizarUsuario: setUsuario,
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
