# API Client Directory

This directory contains functions responsible for making HTTP requests to the backend server. It abstracts the data fetching logic away from the UI components.

## Implementation Guide

-   **HTTP Client**: Use a library like `axios` or the built-in `fetch` API to make requests.
-   **Base URL**: Create a centralized `axios` instance with the base URL of the backend API configured. This makes it easy to switch between development and production environments.
-   **File per Resource**: Organize files by the API resource they interact with (e.g., `auth.js`, `courses.js`).
-   **Function per Endpoint**: Each file should export functions that correspond to specific backend endpoints (e.g., `login(credentials)`, `getCourses()`).
-   **Authentication**: For protected routes, ensure that the JWT token (stored in local storage or a state management solution) is attached to the `Authorization` header of the request.

### Example (`index.js` setting up axios)

```javascript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the token in headers
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
```

### Example (`auth.js`)

```javascript
import apiClient from './';

export const login = async (email, password) => {
  const response = await apiClient.post('/auth/login', { email, password });
  return response.data;
};

export const register = async (userData) => {
  const response = await apiClient.post('/auth/register', userData);
  return response.data;
};
```
