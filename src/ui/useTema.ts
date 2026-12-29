import { useEffect, useState } from 'react';

export type Tema = 'oscuro' | 'claro';

// Preferencia de este dispositivo; no es contenido del usuario.
const leer = (): Tema => {
  try { return localStorage.getItem('tema') === 'claro' ? 'claro' : 'oscuro'; } catch { return 'oscuro'; }
};

export function useTema() {
  const [tema, setTema] = useState<Tema>(leer);
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    try { localStorage.setItem('tema', tema); } catch { /* sin almacenamiento: no se recuerda */ }
  }, [tema]);
  return [tema, () => setTema((t) => (t === 'oscuro' ? 'claro' : 'oscuro'))] as const;
}
