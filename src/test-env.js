// Test script to verify environment variables
console.log('Environment variables:');
console.log('PROD:', import.meta.env.PROD);
console.log('DEV:', import.meta.env.DEV);
console.log('VITE_API_BASE_URL:', import.meta.env.VITE_API_BASE_URL);
console.log('API_BASE_URL:', import.meta.env.VITE_API_BASE_URL || '/api');