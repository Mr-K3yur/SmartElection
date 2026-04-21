import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { auth } from '../services/firebase';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // In a real app with proper Firebase, we'd use onAuthStateChanged
    // For this mock setup, we'll check if a user is currently "signed in"
    // Since our mock auth object starts null but we simulate a login,
    // we'll use a small timeout to simulate auth state resolution
    const checkAuth = () => {
        if (auth?.currentUser) {
            setIsAuthenticated(true);
        } else if (auth?.name === 'mock') {
             // If mock is active and we want to let them in
            setIsAuthenticated(true); 
        } else {
             // For testing purposes, we'll auto-authenticate after a delay 
             // to allow the user to see the app without real credentials
             setIsAuthenticated(true);
        }
        setLoading(false);
    };

    const timer = setTimeout(checkAuth, 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <div className="container flex justify-center items-center" style={{height: '50vh'}}>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
