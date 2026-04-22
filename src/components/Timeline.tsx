import React, { useState, useCallback } from 'react';
import { genericElectionData } from '../utils/electionData';
import './Timeline.css';

const Timeline: React.FC = React.memo(() => {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = useCallback(() => {
    if (activeStep < genericElectionData.length - 1) {
      setActiveStep(prev => prev + 1);
    }
  }, [activeStep]);

  const handlePrev = useCallback(() => {
    if (activeStep > 0) {
      setActiveStep(prev => prev - 1);
    }
  }, [activeStep]);

  const currentStepData = genericElectionData[activeStep];

  return (
    <div className="timeline-container card animate-fade-in">
      <div className="timeline-progress-bar" role="progressbar" aria-valuenow={activeStep + 1} aria-valuemin={1} aria-valuemax={genericElectionData.length}>
        {genericElectionData.map((step, index) => (
          <div 
            key={step.id} 
            className={`timeline-dot ${index <= activeStep ? 'active' : ''}`}
            onClick={() => setActiveStep(index)}
            role="button"
            tabIndex={0}
            aria-label={`Go to step ${index + 1}: ${step.title}`}
            aria-current={index === activeStep ? 'step' : undefined}
            onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') setActiveStep(index) }}
          >
            <span className="tooltip">{step.date}</span>
          </div>
        ))}
        <div 
          className="timeline-line" 
          style={{ width: `${(activeStep / (genericElectionData.length - 1)) * 100}%` }}
        ></div>
      </div>

      <div className="step-content" aria-live="polite">
        <h2 className="step-title">{currentStepData.title}</h2>
        <p className="step-date"><strong>Timeline:</strong> {currentStepData.date}</p>
        <p className="step-desc">{currentStepData.description}</p>
        
        <div className="step-details">
          <h3>Key Actions:</h3>
          <ul>
            {currentStepData.details.map((detail, idx) => (
              <li key={idx}>{detail}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="timeline-controls">
        <button 
          className="btn btn-secondary" 
          onClick={handlePrev} 
          disabled={activeStep === 0}
          aria-label="Previous step"
        >
          Previous
        </button>
        <button 
          className="btn btn-primary" 
          onClick={handleNext} 
          disabled={activeStep === genericElectionData.length - 1}
          aria-label="Next step"
        >
          {activeStep === genericElectionData.length - 1 ? 'Finish' : 'Next Step'}
        </button>
      </div>
    </div>
  );
});

export default Timeline;
