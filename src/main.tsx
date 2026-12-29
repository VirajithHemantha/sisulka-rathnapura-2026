import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/gemunu-libre/600.css';
import '@fontsource/gemunu-libre/800.css';
import '@fontsource-variable/noto-sans-sinhala/wght.css';
import App from './App';
import './index.css';
import './inner.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
