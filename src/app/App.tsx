import { Route, Routes, useLocation } from 'react-router';
import { Menu } from '../ui/Menu';
import { Aro } from '../ui/Aro';
import { Inicio } from './Inicio';
import { Acropolis, Modulo } from '../funciones/acropolis/Acropolis';
import { Partenon } from '../funciones/partenon/Partenon';

export function App() {
  const { pathname } = useLocation();
  return (
    <>
      <Menu />
      <Aro espacio={pathname.split('/')[1] ?? ''}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/acropolis" element={<Acropolis />} />
          <Route path="/acropolis/:id" element={<Modulo />} />
          <Route path="/partenon" element={<Partenon />} />
          <Route path="*" element={<Inicio />} />
        </Routes>
      </Aro>
    </>
  );
}
