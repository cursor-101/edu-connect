import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import AppRouter from './routes/AppRouter';
import './assets/styles/main.css';

import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <AppRouter />
          </main>
          {/* Footer can be added here later */}
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
