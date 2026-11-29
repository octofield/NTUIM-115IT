import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter 使用瀏覽器的網址列來管理路由 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
