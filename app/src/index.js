import React from 'react';
import axios from "axios";
import ReactDOM from 'react-dom/client';
import './index.css'; // Custom CSS file for styling
import App from './App'; // Main App component
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS for styling
import { BrowserRouter } from 'react-router-dom'; // Import BrowserRouter for routing
import { ToastContainer } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css'; 
// Create the root element where the React app will be rendered
const root = ReactDOM.createRoot(document.getElementById('root'));

axios.defaults.headers.post['Content-Type'] = 'application/json';

// Render the app within BrowserRouter to enable routing
root.render(
  <React.StrictMode>
    <BrowserRouter> {/* Wrap the entire app with BrowserRouter */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

