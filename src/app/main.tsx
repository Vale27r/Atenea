import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import { App } from './App';
import { Entrada } from './Entrada';
import '../estilos/base.css';

// HashRouter: GitHub Pages no resuelve rutas del lado del servidor.
createRoot(document.getElementById('raiz')!).render(
  <StrictMode><HashRouter><App /></HashRouter><Entrada /></StrictMode>,
);
