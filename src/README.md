# Src Directory (Frontend)

This directory is the main container for all the frontend React application source code.

## Key Files

-   `index.js`: This is the entry point of the React application. Its primary responsibilities are:
    -   Rendering the root `App` component into the DOM.
    -   Wrapping the `App` component with any global context providers (e.g., `AuthProvider`, `ThemeProvider`).
    -   Importing global stylesheets from `assets/styles`.

-   `App.js`: This is the root component of the application. It is responsible for:
    -   Setting up the main application layout, often including the `Navbar` and `Footer`.
    -   Including the `AppRouter` component to handle all page routing.

## Implementation Guide

-   **Keep them Lean**: `index.js` and `App.js` should be kept as clean as possible. They are for setup and wiring, not for business logic.
-   **Provider Order**: When wrapping the app in multiple context providers, be mindful of the order if one context depends on another.

### Example (`index.js`)

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './contexts/AuthContext';
import './assets/styles/main.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
```

### Example (`App.js`)

```javascript
import React from 'react';
import AppRouter from './routes/AppRouter';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <AppRouter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
```
