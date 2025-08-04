import React from 'react';
import ReactDOM from 'react-dom/client';
import RootComponent from './App'; // Changed import name

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RootComponent /> {/* Use the renamed component */}
  </React.StrictMode>
);