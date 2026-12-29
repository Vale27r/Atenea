// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { App } from '../src/app/App';
import { ETAPAS, MODULOS } from '../src/dominio/estructura';

afterEach(cleanup);
const abrir = (ruta: string) => render(<MemoryRouter initialEntries={[ruta]}><App /></MemoryRouter>);
const titulo = () => screen.getByRole('heading', { level: 1 }).textContent;

describe('navegación', () => {
  it.each(MODULOS)('abre el módulo %s', (id, nombre) => {
    abrir(`/acropolis/${id}`);
    expect(titulo()).toBe(nombre);
  });
  it('recorre las siete etapas', () => {
    abrir('/partenon');
    for (const etapa of ETAPAS) {
      expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(etapa);
      fireEvent.click(screen.getByText('Siguiente etapa'));
    }
  });
  it('las flechas dan la vuelta entre la etapa 1 y la 7', () => {
    abrir('/partenon');
    const etapa = () => screen.getByRole('heading', { level: 2 }).textContent;
    fireEvent.click(screen.getByLabelText('Etapa anterior'));
    expect(etapa()).toBe(ETAPAS[6]);
    fireEvent.click(screen.getByLabelText('Etapa siguiente'));
    expect(etapa()).toBe(ETAPAS[0]);
  });
  it('navega desde el menú y vuelve', () => {
    abrir('/');
    fireEvent.click(screen.getByLabelText('Abrir menú'));
    expect(screen.queryByRole('link', { name: 'Prompts' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Acrópolis' }));
    expect(titulo()).toBe('¿Qué quieres hacer hoy?');
    fireEvent.click(screen.getByRole('link', { name: 'Prompts' }));
    expect(titulo()).toBe('Prompts');
    fireEvent.click(screen.getByText('Volver a Acrópolis'));
    expect(titulo()).toBe('Acrópolis');
  });
  it('empieza en oscuro y cambia a claro', () => {
    abrir('/');
    expect(document.documentElement.dataset.tema).toBe('oscuro');
    fireEvent.click(screen.getByLabelText('Usar modo claro'));
    expect(document.documentElement.dataset.tema).toBe('claro');
  });
});
