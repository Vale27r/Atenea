import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { ChevronDown, Menu as Icono, Moon, Sun, X } from 'lucide-react';
import { MODULOS } from '../dominio/estructura';
import { useTema } from './useTema';

export function Menu() {
  const [abierto, setAbierto] = useState(false);
  const [tema, alternar] = useTema();
  const [desplegado, setDesplegado] = useState(false);
  const cerrar = () => setAbierto(false);
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar();
    addEventListener('keydown', tecla);
    return () => removeEventListener('keydown', tecla);
  }, []);
  return (
    <>
      <header>
        <button className="icono" onClick={() => setAbierto(true)} aria-label="Abrir menú" aria-expanded={abierto}><Icono /></button>
        <button className="icono" onClick={alternar} aria-label={tema === 'oscuro' ? 'Usar modo claro' : 'Usar modo oscuro'}>
          {tema === 'oscuro' ? <Sun /> : <Moon />}
        </button>
      </header>
      {abierto && <div className="velo" onClick={cerrar} />}
      <nav className={abierto ? 'lateral abierto' : 'lateral'} inert={!abierto} aria-label="Navegación principal">
        <button className="icono" onClick={cerrar} aria-label="Cerrar menú"><X /></button>
        <NavLink to="/" end onClick={cerrar}>Inicio</NavLink>
        <button type="button" className="padre" aria-expanded={desplegado} onClick={() => setDesplegado((d) => !d)}>
          Acrópolis <ChevronDown size={18} />
        </button>
        {desplegado && <NavLink className="sub" to="/acropolis" end onClick={cerrar}>Ver todo</NavLink>}
        {desplegado && MODULOS.map(([id, n]) => <NavLink key={id} className="sub" to={`/acropolis/${id}`} onClick={cerrar}>{n}</NavLink>)}
        <NavLink to="/partenon" onClick={cerrar}>Partenón</NavLink>
      </nav>
    </>
  );
}
