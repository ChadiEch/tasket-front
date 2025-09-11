// Test environment variables
console.log('VITE_API_BASE_URL:', import.meta.env.VITE_API_BASE_URL);
console.log('API_BASE_URL constant:', API_BASE_URL);

// Test if the variable is accessible
if (import.meta.env.VITE_API_BASE_URL) {
  console.log('Environment variable is set');
} else {
  console.log('Environment variable is not set');
}