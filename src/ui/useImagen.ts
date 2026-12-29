import { useState, type ChangeEvent } from 'react';

/** Imagen decorativa elegida en este dispositivo (preferencia, no contenido). */
export function useImagen(clave: string) {
  const [url, setUrl] = useState<string | null>(() => {
    try { return localStorage.getItem(clave); } catch { return null; }
  });
  async function elegir(e: ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    const bmp = await createImageBitmap(archivo);
    const k = Math.min(1, 900 / Math.max(bmp.width, bmp.height));
    const lienzo = document.createElement('canvas');
    lienzo.width = bmp.width * k;
    lienzo.height = bmp.height * k;
    lienzo.getContext('2d')?.drawImage(bmp, 0, 0, lienzo.width, lienzo.height);
    const datos = lienzo.toDataURL('image/jpeg', 0.82);
    setUrl(datos);
    try { localStorage.setItem(clave, datos); } catch { /* sin espacio: dura hasta recargar */ }
  }
  return [url, elegir] as const;
}
