import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { BaseAtenea, type Nota } from '../src/datos/baseDeDatos';
import { repositorioLocal } from '../src/datos/repositorioLocal';
import { nuevaEntidad } from '../src/dominio/entidad';

describe('repositorio local', () => {
  it('persiste, separa propietarios y usa la papelera', async () => {
    const db = new BaseAtenea('prueba');
    const nota: Nota = { ...nuevaEntidad('u1'), titulo: 'a', contenido: 'b' };
    await repositorioLocal<Nota>(db.notas).guardar(nota);
    db.close();

    const otra = new BaseAtenea('prueba');
    const repo = repositorioLocal<Nota>(otra.notas);
    expect(await repo.listar('u1')).toHaveLength(1);
    expect(await repo.listar('u2')).toHaveLength(0);
    await repo.enviarAPapelera(nota.id);
    expect(await repo.listar('u1')).toHaveLength(0);
    expect((await repo.obtener(nota.id))?.version).toBe(2);
  });
});
