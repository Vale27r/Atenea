import { Link } from 'react-router';
import { useImagen } from '../ui/useImagen';

export function Inicio() {
  const [imagen, elegir] = useImagen('imagen-inicio');
  return (
    <section className="inicio">
      <div className="marco" aria-hidden="true"><div className="halo" />{imagen ? <img src={imagen} alt="" /> : <div className="columnas"><i /><i /><i /><i /><i /></div>}</div>
      <label className="cambiar">Cambiar imagen<input type="file" accept="image/*" onChange={elegir} hidden /></label>
      <h1>¿Qué quieres hacer hoy?</h1>
      <div className="puertas">
        <Link className="boton principal" to="/acropolis">Acrópolis<small>Tus recursos</small></Link>
        <Link className="boton" to="/partenon">Partenón<small>Tus proyectos</small></Link>
      </div>
    </section>
  );
}
