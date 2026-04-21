import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithGoogle } from '../services/firebase';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
      console.log('Logged in successfully');
      navigate('/wizard');
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="card glass flex-col items-center" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>
          Your Election Assistant
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Navigate the voting process with confidence. Understand timelines, find what you need, and get answers to your questions instantly.
        </p>
        
        <div className="flex" style={{ gap: '1rem' }}>
          <button onClick={handleLogin} className="btn btn-primary" aria-label="Sign in to get started">
            Get Started (Sign In)
          </button>
          <Link to="/wizard" className="btn btn-secondary" aria-label="Skip sign in and explore the wizard">
            Explore Without Account
          </Link>
        </div>
      </div>
      
      <div className="flex justify-center" style={{ gap: '2rem', marginTop: '4rem', flexWrap: 'wrap' }}>
         <div className="card" style={{ flex: '1', minWidth: '250px' }}>
            <h3 style={{ color: 'var(--primary)' }}>Interactive Timeline</h3>
            <p>Follow a step-by-step guide to ensure you never miss a deadline for registration or voting.</p>
         </div>
         <div className="card" style={{ flex: '1', minWidth: '250px' }}>
            <h3 style={{ color: 'var(--secondary)' }}>Smart Assistant</h3>
            <p>Ask questions and get immediate answers regarding polling locations, ID requirements, and more.</p>
         </div>
         <div className="card" style={{ flex: '1', minWidth: '250px' }}>
            <h3 style={{ color: 'var(--accent)' }}>Secure & Private</h3>
            <p>We use Google authentication to ensure your experience is secure and your data is protected.</p>
         </div>
      </div>
    </div>
  );
};

export default Home;
