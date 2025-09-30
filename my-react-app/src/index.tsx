import React from 'react';
import ReactDOM from 'react-dom/client'; // Thay đổi import này
import App from './components/App';

// Tìm phần tử gốc trong HTML
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

// Tạo một "root" cho ứng dụng React
const root = ReactDOM.createRoot(rootElement);

// Render ứng dụng vào root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);