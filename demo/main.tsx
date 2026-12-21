import '@fontsource-variable/noto-sans-kr';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './tailwind.css';
import './styles.css';

createRoot(document.getElementById('root')!).render(<App />);
