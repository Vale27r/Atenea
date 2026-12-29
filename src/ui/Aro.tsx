import { useLayoutEffect, useRef, type ReactNode } from 'react';

export const sinMovimiento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true;

/** Aro de luz: solo al entrar o salir de Acrópolis y Partenón. */
export function Aro({ espacio, children }: { espacio: string; children: ReactNode }) {
  const caja = useRef<HTMLElement>(null);
  const onda = useRef<HTMLDivElement>(null);
  const anterior = useRef(espacio);
  useLayoutEffect(() => {
    if (anterior.current === espacio) return;
    anterior.current = espacio;
    if (sinMovimiento() || !caja.current?.animate) return;
    const r = Math.hypot(innerWidth, innerHeight) * 0.65;
    const op = { duration: 1100, easing: 'cubic-bezier(.7,0,.2,1)' };
    caja.current.animate([{ clipPath: 'circle(0px at 50% 45%)' }, { clipPath: `circle(${r}px at 50% 45%)` }], op);
    onda.current?.animate([{ width: 0, height: 0, opacity: 1 }, { width: `${2 * r}px`, height: `${2 * r}px`, opacity: 1 }], op);
  }, [espacio]);
  return (<><main ref={caja}>{children}</main><div ref={onda} className="onda" aria-hidden="true" /></>);
}
