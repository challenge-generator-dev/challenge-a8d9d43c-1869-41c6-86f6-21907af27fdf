import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <main>
      <h1>Reto de verificación</h1>
      <p>La aplicación está lista para comenzar.</p>
    </main>
  </StrictMode>,
);