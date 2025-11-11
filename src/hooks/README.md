# Hooks Directory

This directory contains custom React hooks to encapsulate and reuse stateful logic across multiple components.

## Files

-   `useAuth.js`: A simple hook to provide easy access to the `AuthContext`. This avoids having to import `useContext` and `AuthContext` in every component that needs auth state.
-   `useApi.js`: A hook for simplifying API requests. It can handle loading, error, and data states automatically.

## Implementation Guide

-   **Naming Convention**: Custom hooks must start with the word `use` (e.g., `useToggle`, `useFetchData`).
-   **Reusability**: The logic inside a hook should be generic and not tied to a specific component's business logic.
-   **Return Values**: Hooks can return values in any format, but returning an array (like `useState`) or an object is common.

### Example (`useAuth.js`)

```javascript
import { useContext } from 'react';
import AuthContext from '../contexts/AuthContext';

const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default useAuth;
```

### Example (`useApi.js`)

```javascript
import { useState, useEffect } from 'react';

const useApi = (apiFunc) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFunc(...args);
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, request };
};

export default useApi;
```
