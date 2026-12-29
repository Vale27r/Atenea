import type { EntityTable } from 'dexie';
import { modificar, type Entidad } from '../dominio/entidad';
import type { Repositorio } from '../dominio/repositorio';

export function repositorioLocal<T extends Entidad>(tabla: EntityTable<T, 'id'>): Repositorio<T> {
  const t = tabla as unknown as import('dexie').Table<T, string>;
  return {
    obtener: (id) => t.get(id),
    listar: (propietarioId) =>
      t.where('propietarioId').equals(propietarioId).filter((e) => !e.eliminadoEn).toArray(),
    guardar: async (e) => { await t.put(e); },
    enviarAPapelera: (id) =>
      t.db.transaction('rw', t, async () => {
        const e = await t.get(id);
        if (e && !e.eliminadoEn) {
          await t.put({ ...modificar<Entidad>(e, {}), eliminadoEn: new Date().toISOString() } as T);
        }
      }),
  };
}
