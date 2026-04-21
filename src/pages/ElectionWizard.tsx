import React from 'react';
import { Link } from 'react-router-dom';
import Timeline from '../components/Timeline';
import ChatAssistant from '../components/ChatAssistant';

const ElectionWizard: React.FC = () => {
  return (
    <div className="container" style={{ padding: '2rem 1.5rem', maxWidth: '1200px' }}>
      <header className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 style={{ color: 'var(--primary)', marginBottom: '0.25rem' }}>Election Process Guide</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Follow the timeline and ask questions along the way.</p>
        </div>
        <Link to="/" className="btn btn-secondary">Back to Home</Link>
      </header>

      <div className="flex" style={{ gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '2', minWidth: '300px' }}>
          <section aria-labelledby="timeline-heading">
            <h2 id="timeline-heading" className="sr-only" style={{ display: 'none' }}>Election Timeline</h2>
            <Timeline />
          </section>
        </div>
        
        <div style={{ flex: '1', minWidth: '300px' }}>
          <section aria-labelledby="assistant-heading">
            <h2 id="assistant-heading" className="sr-only" style={{ display: 'none' }}>Virtual Assistant</h2>
            <ChatAssistant />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ElectionWizard;
