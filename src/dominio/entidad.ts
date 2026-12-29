/** Campos comunes. Preparados para sincronizar y para varios usuarios. */
export interface Entidad {
  id: string;
  propietarioId: string;
  version: number;
  creadoEn: string;
  actualizadoEn: string;
  eliminadoEn: string | null;
}

export function nuevaEntidad(propietarioId: string, ahora = new Date()): Entidad {
  const fecha = ahora.toISOString();
  return {
    id: crypto.randomUUID(), propietarioId, version: 1,
    creadoEn: fecha, actualizadoEn: fecha, eliminadoEn: null,
  };
}

export function modificar<T extends Entidad>(e: T, cambios: Partial<Omit<T, keyof Entidad>>, ahora = new Date()): T {
  return { ...e, ...cambios, version: e.version + 1, actualizadoEn: ahora.toISOString() };
}
