import React from 'react'
import { AuthProvider } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import { WebSocketProvider } from './context/WebSocketContext'
import { useAuth } from './context/AuthContext'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import MobileNavigation from './components/MobileNavigation'
import Login from './components/auth/Login'
import NotificationContainer from './components/NotificationContainer'

function AppContent() {
  const { user, loading, error } = useAuth()

  // Add error boundary for debugging
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-red-800 mb-4">Authentication Error</h1>
          <p className="text-red-600 mb-4">{error}</p>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <span className="font-medium">Troubleshooting Tips:</span>
                  <ul className="list-disc list-inside mt-1">
                    <li>Check your backend connection settings in .env</li>
                    <li>Ensure your backend service is running</li>
                    <li>Try enabling mock data mode by setting VITE_USE_MOCK_DATA=true in .env</li>
                  </ul>
                </p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 mr-2"
          >
            Reload Page
          </button>
          <button 
            onClick={() => {
              localStorage.removeItem('authToken');
              window.location.reload();
            }} 
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Clear Auth Token
          </button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Login />
  }

  return (
    <WebSocketProvider>
      <AppProvider>
        <div className="flex flex-col min-h-screen bg-gray-50">
          {/* Desktop Header */}
          <div className="hidden md:block">
            <Header />
          </div>
          
          {/* Mobile Navigation */}
          <MobileNavigation />
          
          <div className="flex flex-1">
            {/* Desktop Sidebar */}
            <Sidebar />
            
            {/* Main Content */}
            <main className="flex-1 overflow-auto">
              <MainContent />
            </main>
          </div>
          
          {/* Real-time Notifications */}
          <NotificationContainer />
        </div>
      </AppProvider>
    </WebSocketProvider>
  )
}

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </div>
  )
}

export default App