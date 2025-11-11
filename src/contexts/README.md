# Contexts Directory

This directory holds the React Context providers for managing global state across the application.

## Files

-   `AuthContext.js`: Manages application-wide authentication state, including the user object, JWT token, and loading status.
-   `CourseContext.js` (optional): Could be used to manage state related to courses, such as the list of all courses or the currently selected course.

## Implementation Guide

-   **Create Context**: Use `React.createContext()` to create a new context object.
-   **Create Provider**: Create a provider component (e.g., `AuthProvider`) that will wrap the application or a part of it. This component will use the `useState` and `useEffect` hooks to manage the state.
-   **State Logic**: The provider will contain the logic for updating the state (e.g., `login`, `logout` functions). The `login` function would typically call the API, store the token in `localStorage`, and update the context's state.
-   **Provide Value**: The provider component passes the state and updater functions down to its children via the `value` prop.
-   **Wrap Application**: Wrap the main `App` component (or relevant parts of the component tree) with your context providers in `src/index.js` or `src/App.js`.

### Example (`AuthContext.js`)

```javascript
import React, { createContext, useState, useEffect } from 'react';
import apiClient from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // On initial load, try to fetch user data if a token exists
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      apiClient.get('/auth/me').then(res => {
        setUser(res.data.data);
      }).catch(() => {
        // Token is invalid
        localStorage.removeItem('token');
        setToken(null);
      }).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const authContextValue = { user, token, loading, login, logout, isAuthenticated: !!user };

  return (
    <AuthContext.Provider value={authContextValue}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
```
