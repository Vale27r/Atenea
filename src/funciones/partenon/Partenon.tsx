import { useRef, useState } from 'react';
import { ETAPAS } from '../../dominio/estructura';

const N = ETAPAS.length;

export function Partenon() {
  const [s, setS] = useState(0);
  const x0 = useRef(0);
  const ir = (n: number) => setS((n + N) % N);
  return (
    <section className="partenon">
      <h1>Partenón</h1>
      <div className="rueda"
        onPointerDown={(e) => { x0.current = e.clientX; }}
        onPointerUp={(e) => { const d = e.clientX - x0.current; if (Math.abs(d) > 35) ir(s + (d < 0 ? 1 : -1)); }}>
        <div className="orbita" style={{ transform: `rotate(${-s * 30}deg)` }}>
          {ETAPAS.map((etapa, i) => (
            <button key={etapa} className={i === s ? 'punto activo' : 'punto'} style={{ transform: `rotate(${i * 30}deg) translateY(-260px)` }}
              onClick={() => ir(i)} aria-label={etapa} aria-current={i === s ? 'step' : undefined}>{i + 1}</button>
          ))}
        </div>
        <h2 key={s} className="etapa" aria-live="polite">{ETAPAS[s]}</h2>
      </div>
      <div className="fila">
        <button className="boton" onClick={() => ir(s - 1)} aria-label="Etapa anterior">‹</button>
        <button className="boton principal" onClick={() => ir(s + 1)}>Siguiente etapa</button>
        <button className="boton" onClick={() => ir(s + 1)} aria-label="Etapa siguiente">›</button>
      </div>
      <p>Vista de las etapas. La creación de proyectos llega en la Fase 4.</p>
    </section>
  );
}
