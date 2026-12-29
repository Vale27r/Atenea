import Dexie, { type EntityTable } from 'dexie';
import type { Entidad } from '../dominio/entidad';

export interface Nota extends Entidad { titulo: string; contenido: string }

export class BaseAtenea extends Dexie {
  notas!: EntityTable<Nota, 'id'>;
  constructor(nombre = 'atenea') {
    super(nombre);
    // Nunca editar una versión publicada: añadir version(2), version(3)...
    this.version(1).stores({ notas: 'id, propietarioId, actualizadoEn' });
  }
}
