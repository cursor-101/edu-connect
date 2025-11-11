# Routes Directory

This directory is responsible for defining the application's routing logic.

## Files

-   `AppRouter.js`: This file contains the main routing configuration for the application using `react-router-dom`.
-   `PrivateRoute.js` (optional): A custom route component that checks if a user is authenticated before rendering a component. If not, it redirects them to the login page.

## Implementation Guide

-   **React Router**: Use the `react-router-dom` library to define routes.
-   **Route Definitions**: Use `<Routes>` and `<Route>` to map URL paths to their corresponding page components from the `pages/` directory.
-   **Protected Routes**: Wrap routes that require authentication with a `PrivateRoute` component to enforce access control.
-   **Not Found**: Include a catch-all route (`path="*"`) to handle 404 Not Found errors gracefully.

### Example (`AppRouter.js`)

```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import CourseListPage from '../pages/CourseListPage';
import PrivateRoute from './PrivateRoute'; // Assuming this component exists
import DashboardPage from '../pages/DashboardPage';

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/courses" element={<CourseListPage />} />

        {/* Private Routes */}
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />

        {/* <Route path="*" element={<NotFoundPage />} /> */}
      </Routes>
    </Router>
  );
};

export default AppRouter;
```

### Example (`PrivateRoute.js`)

```javascript
import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
```
