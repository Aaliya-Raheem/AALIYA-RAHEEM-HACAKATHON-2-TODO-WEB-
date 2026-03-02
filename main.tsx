import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx'; // Import App
import './index.css';
// import './App.css'; // Remove temporarily if exists

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);