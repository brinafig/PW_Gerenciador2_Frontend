import { useState, useRef, useEffect, useCallback } from "react";

//mensagem de sucesso que some sozinha depois de alguns segundos
export function useAviso(duracaoMs = 4000) {
  const [aviso, setAviso] = useState("");
  const timer = useRef(null);

  const avisar = useCallback(
    (texto) => {
      clearTimeout(timer.current);
      setAviso(texto);
      if (texto) timer.current = setTimeout(() => setAviso(""), duracaoMs);
    },
    [duracaoMs]
  );

  useEffect(() => () => clearTimeout(timer.current), []); //limpa o timer ao sair da tela
  return [aviso, avisar];
}
