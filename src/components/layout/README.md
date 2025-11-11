# Layout Components Directory

This directory contains components that define the main structure and layout of the application's user interface.

## Components

-   `Navbar.js`: The main navigation bar at the top of the page. It should include the site logo, links to major pages (Courses, Community), and user-related actions (Login, Register, or a user menu with Logout).
-   `Footer.js`: The footer at the bottom of the page. It might contain copyright information, links to terms of service, etc.
-   `Sidebar.js` (optional): A sidebar for navigation, perhaps within a user dashboard or a course page.
-   `PageLayout.js` (optional): A wrapper component that includes the `Navbar`, `Footer`, and a main content area. This helps ensure all pages have a consistent layout.

## Implementation Guide

-   **Global State**: The `Navbar` will likely need to access the global `AuthContext` to display different content for logged-in vs. anonymous users.
-   **Routing**: Use `Link` or `NavLink` from `react-router-dom` for navigation to prevent full page reloads.
-   **Styling**: These components are often styled with a CSS framework (like Bootstrap) or custom styles to be responsive and visually consistent.

### Example (`Navbar.js`)

```javascript
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);

  return (
    <nav>
      <Link to="/">EduConnect</Link>
      <div>
        <Link to="/courses">Courses</Link>
        <Link to="/community">Community</Link>
        {isAuthenticated ? (
          <>
            <span>Welcome, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
```
