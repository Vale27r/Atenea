import type { Entidad } from './entidad';

/** Contrato de almacenamiento. Cambiar de tecnología = nueva implementación. */
export interface Repositorio<T extends Entidad> {
  obtener(id: string): Promise<T | undefined>;
  listar(propietarioId: string): Promise<T[]>;
  guardar(entidad: T): Promise<void>;
  enviarAPapelera(id: string): Promise<void>;
}
