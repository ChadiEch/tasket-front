import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { AuthProvider } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import { WebSocketProvider } from './context/WebSocketContext'

// Test backend connection
const testConnection = async () => {
  try {
    console.log('Testing connection to:', import.meta.env.VITE_API_BASE_URL);
    
    const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/auth/profile', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    console.log('Connection test result:', response.status, response.ok);
  } catch (error) {
    console.error('Connection test failed:', error.message);
  }
};

// Run the test
testConnection();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <AppProvider>
        <WebSocketProvider>
          <App />
        </WebSocketProvider>
      </AppProvider>
    </AuthProvider>
  </React.StrictMode>,
)