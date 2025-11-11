# Auth Components Directory

This directory contains React components specifically related to user authentication features.

## Components

-   `LoginForm.js`: A form for users to enter their credentials (email/password) to log in. This component will manage its own form state and handle form submission.
-   `RegisterForm.js`: A form for new users to sign up. It will include fields for username, email, password, and password confirmation.
-   `AuthLayout.js` (optional): A layout component to provide a consistent look and feel for authentication-related pages (e.g., a centered card on a simple background).

## Implementation Guide

-   **Form State**: Manage form input state using the `useState` hook.
-   **API Interaction**: On form submission, call the appropriate function from `src/api/auth.js` (e.g., `login`, `register`).
-   **User Feedback**: Provide feedback to the user during and after submission (e.g., disable the button and show a spinner while loading, display success or error messages).
-   **Context/State Management**: Upon a successful login or registration, use the `AuthContext` to update the global application state with the user's information and token.

### Example (`LoginForm.js`)

```javascript
import React, { useState, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { login } from '../../api/auth';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setAuthData } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      setAuthData(data); // Update global auth state
      // Redirect to dashboard
    } catch (error) {
      console.error('Login failed', error);
      // Show error message to user
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* ... form inputs for email and password ... */}
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
```
