import { StrictMode } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createRoot } from 'react-dom/client'
import axios from 'axios';

// Vite mein process.env ke bajaye import.meta.env use karein
axios.defaults.baseURL = import.meta.env.VITE_API_URL;
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
