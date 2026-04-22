import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import * as firebaseServices from '../services/firebase';

// Mock the auth service
vi.mock('../services/firebase', () => {
  return {
    auth: {
      currentUser: null,
      name: 'mock'
    }
  };
});

describe('ProtectedRoute Component', () => {
  it('redirects to home if unauthenticated', async () => {
    // Override the mock for this test
    firebaseServices.auth.name = 'real';
    firebaseServices.auth.currentUser = null;

    render(
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route path="/" element={<div data-testid="home-page">Home</div>} />
          <Route 
            path="/protected" 
            element={
              <ProtectedRoute>
                <div data-testid="protected-content">Protected</div>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </MemoryRouter>
    );

    // After loading delay, it should show home
    expect(await screen.findByTestId('home-page')).toBeInTheDocument();
  });

  it('renders children if authenticated', async () => {
    // Set to mock so it authenticates
    firebaseServices.auth.name = 'mock';

    render(
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route path="/" element={<div data-testid="home-page">Home</div>} />
          <Route 
            path="/protected" 
            element={
              <ProtectedRoute>
                <div data-testid="protected-content">Protected Content</div>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByTestId('protected-content')).toBeInTheDocument();
  });
});
