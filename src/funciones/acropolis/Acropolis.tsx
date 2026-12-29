import { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { MODULOS } from '../../dominio/estructura';

const N = MODULOS.length;

export function Acropolis() {
  const [giro, setGiro] = useState(0);
  const x0 = useRef(0);
  const deslizado = useRef(false);
  const ir = useNavigate();
  return (
    <section className="acropolis">
      <h1>Acrópolis</h1>
      <div className="mundo"
        onPointerDown={(e) => { x0.current = e.clientX; deslizado.current = false; }}
        onPointerUp={(e) => { const d = e.clientX - x0.current; if (Math.abs(d) > 35) { deslizado.current = true; setGiro((g) => g + (d < 0 ? 1 : -1)); } }}>
        {MODULOS.map(([id, nombre], i) => {
          let d = (((i - giro) % N) + N) % N;
          if (d > N / 2) d -= N;
          const lejos = Math.abs(d) > 2;
          return (
            <button key={id} data-d={d} className={`placa tono${i % 3}`} tabIndex={lejos ? -1 : 0} aria-hidden={lejos}
              style={{ transform: `translateX(${d * 125}px) translateZ(${-Math.abs(d) * 170}px) rotateY(${-d * 38}deg)`, opacity: lejos ? 0 : 1 - Math.abs(d) * 0.28, zIndex: N - Math.abs(d), pointerEvents: lejos ? 'none' : 'auto' }}
              onClick={() => { if (deslizado.current) return; if (d) setGiro((g) => g + d); else ir(id); }}>
              <span>{nombre}</span>
            </button>
          );
        })}
      </div>
      <div className="fila">
        <button className="boton" onClick={() => setGiro((g) => g - 1)} aria-label="Módulo anterior">‹</button>
        <button className="boton" onClick={() => setGiro((g) => g + 1)} aria-label="Módulo siguiente">›</button>
      </div>
    </section>
  );
}

export function Modulo() {
  const { id } = useParams();
  const i = MODULOS.findIndex(([m]) => m === id);
  return (
    <section className={`modulo tono${Math.max(i, 0) % 3}`}>
      <h1>{MODULOS[i]?.[1] ?? 'Módulo no encontrado'}</h1>
      <p>Este módulo aún está vacío. Podrás guardar contenido en las fases siguientes.</p>
      <Link className="boton" to="/acropolis">Volver a Acrópolis</Link>
    </section>
  );
}
