import React, { useState, useEffect } from 'react';

const BackendStatusChecker = () => {
  const [backendStatus, setBackendStatus] = useState('checking');
  const [apiBaseUrl, setApiBaseUrl] = useState('');
  const [useMockData, setUseMockData] = useState(false);

  useEffect(() => {
    // Get the API base URL and mock data setting from environment variables
    const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api';
    const mockData = import.meta.env.VITE_USE_MOCK_DATA === 'true';
    
    setApiBaseUrl(baseUrl);
    setUseMockData(mockData);

    // If using mock data, show a different message
    if (mockData) {
      setBackendStatus('mock');
      return;
    }

    // Check backend status
    const checkBackendStatus = async () => {
      try {
        // Try to fetch a simple endpoint
        const response = await fetch(`${baseUrl}/auth/profile`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (response.ok) {
          setBackendStatus('connected');
        } else if (response.status === 401) {
          // Unauthorized is still a valid response, meaning backend is connected
          setBackendStatus('connected');
        } else {
          setBackendStatus('error');
        }
      } catch (error) {
        console.error('Backend connection error:', error);
        setBackendStatus('disconnected');
      }
    };

    checkBackendStatus();
  }, []);

  const getStatusMessage = () => {
    switch (backendStatus) {
      case 'checking':
        return 'Checking backend connection...';
      case 'connected':
        return 'Backend connected successfully';
      case 'disconnected':
        return 'Backend disconnected - please check your connection settings';
      case 'error':
        return 'Backend responded with an error';
      case 'mock':
        return 'Using mock data mode - no backend connection required';
      default:
        return 'Unknown status';
    }
  };

  const getStatusColor = () => {
    switch (backendStatus) {
      case 'checking':
        return 'text-yellow-600';
      case 'connected':
        return 'text-green-600';
      case 'disconnected':
        return 'text-red-600';
      case 'error':
        return 'text-orange-600';
      case 'mock':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  if (backendStatus === 'connected' || backendStatus === 'mock') {
    return null; // Don't show anything if connected or using mock data
  }

  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
      <div className="flex">
        <div className="flex-shrink-0">
          <svg className={`h-5 w-5 ${getStatusColor()}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <p className={`text-sm ${getStatusColor()}`}>
            <span className="font-medium">Backend Status:</span> {getStatusMessage()}
          </p>
          {!useMockData && (
            <>
              <p className="text-sm text-gray-700 mt-1">
                Current API URL: {apiBaseUrl}
              </p>
              {backendStatus === 'disconnected' && (
                <div className="mt-2 text-sm text-gray-700">
                  <p>Please ensure:</p>
                  <ul className="list-disc list-inside mt-1">
                    <li>You have a backend service running</li>
                    <li>Your VITE_API_BASE_URL in .env points to the correct backend</li>
                    <li>If running locally, the backend is on port 5002</li>
                    <li>If deploying on Railway, ensure your backend service is named "tasket-back"</li>
                  </ul>
                </div>
              )}
            </>
          )}
          {useMockData && (
            <div className="mt-2 text-sm text-gray-700">
              <p>In mock data mode, you can log in with:</p>
              <ul className="list-disc list-inside mt-1">
                <li>Email: admin@example.com, Password: admin123</li>
                <li>Email: employee@example.com, Password: employee123</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BackendStatusChecker;