import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { SensorProvider } from './context/SensorContext';
import { AlertProvider } from './context/AlertContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SensorProvider>
      <AlertProvider>
        <App />
      </AlertProvider>
    </SensorProvider>
  </React.StrictMode>
);
