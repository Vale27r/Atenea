import { useState } from 'react';
import { useImagen } from '../ui/useImagen';

const vista = () => { try { return sessionStorage.getItem('entrada') === '1'; } catch { return false; } };

export function Entrada() {
  const [oculta, setOculta] = useState(vista);
  const [imagen, elegir] = useImagen('imagen-entrada');
  if (oculta) return null;
  const entrar = () => {
    try { sessionStorage.setItem('entrada', '1'); } catch { /* se mostrará otra vez */ }
    setOculta(true);
  };
  return (
    <div className="entrada" role="dialog" aria-modal="true" aria-label="Atenea">
      <div className="arte">
      {imagen && <img src={imagen} alt="" />}
      <svg className="trazo" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" pathLength="1" /></svg>
      </div>
      <svg className="nombre" viewBox="0 0 600 140" role="img" aria-label="Atenea"><text x="300" y="112" textAnchor="middle">ATENEA</text></svg>
      <p>El museo de tus ideas</p>
      <button className="boton principal" onClick={entrar} autoFocus>Entrar</button>
      <label>Cambiar imagen<input type="file" accept="image/*" onChange={elegir} hidden /></label>
    </div>
  );
}
