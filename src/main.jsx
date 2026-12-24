// Application entry point that mounts React and imports the shared SCSS bundle.
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.scss';

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
