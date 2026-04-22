import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

// Mock the auth service to bypass actual Google Login
vi.mock('../services/firebase', () => {
  return {
    auth: {
      currentUser: null,
      name: 'mock',
      onAuthStateChanged: (cb: any) => { cb(null); return () => {}; }
    },
    analytics: {
      logEvent: vi.fn()
    },
    signInWithGoogle: vi.fn().mockResolvedValue({ uid: 'mock-user-123' })
  };
});

describe('App Integration', () => {
  it('renders home page by default', async () => {
    render(<App />);
    expect(await screen.findByText(/Your Election Assistant/i)).toBeInTheDocument();
  });
});
