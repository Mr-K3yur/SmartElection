import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy loading components for performance
const Home = lazy(() => import('./pages/Home'));
const ElectionWizard = lazy(() => import('./pages/ElectionWizard'));

const App: React.FC = () => {
  return (
    <Router>
      <main>
        <Suspense fallback={<div className="container flex justify-center items-center" style={{ height: '100vh' }}>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/wizard" 
              element={
                <ProtectedRoute>
                  <ElectionWizard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Suspense>
      </main>
    </Router>
  );
};

export default App;
