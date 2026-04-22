import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Timeline from '../components/Timeline';
import ChatAssistant from '../components/ChatAssistant';
import { genericElectionData } from '../utils/electionData';

describe('Timeline Component', () => {
  it('renders the first step by default', () => {
    render(<Timeline />);
    expect(screen.getByText('Voter Registration Deadline')).toBeInTheDocument();
  });

  it('can navigate to the next step', () => {
    render(<Timeline />);
    const nextButton = screen.getByLabelText('Next step');
    fireEvent.click(nextButton);
    expect(screen.getByText('Early Voting Begins')).toBeInTheDocument();
  });
  
  it('cannot navigate backwards from the first step', () => {
    render(<Timeline />);
    const prevButton = screen.getByLabelText('Previous step');
    expect(prevButton).toBeDisabled();
  });

  it('cannot navigate past the last step', () => {
    render(<Timeline />);
    const nextButton = screen.getByLabelText('Next step');
    
    // Click through all steps
    for (let i = 0; i < genericElectionData.length - 1; i++) {
        fireEvent.click(nextButton);
    }
    
    // Verify it's on the last step and button text is Finish
    expect(screen.getByText('Finish')).toBeInTheDocument();
    expect(nextButton).toBeDisabled();
  });
});

describe('ChatAssistant Component', () => {
  it('renders initial greeting', () => {
    render(<ChatAssistant />);
    expect(screen.getByText(/Hello! I am your Election Assistant/i)).toBeInTheDocument();
  });

  it('can send a message', () => {
    render(<ChatAssistant />);
    const input = screen.getByLabelText('Message input');
    const sendButton = screen.getByLabelText('Send message');
    
    fireEvent.change(input, { target: { value: 'How to register?' } });
    fireEvent.click(sendButton);
    
    expect(screen.getByText('How to register?')).toBeInTheDocument();
  });
  
  it('ignores empty messages', () => {
    render(<ChatAssistant />);
    const input = screen.getByLabelText('Message input');
    const sendButton = screen.getByLabelText('Send message');
    
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(sendButton);
    
    // Should only have the initial greeting
    const messages = screen.getAllByRole('log')[0].children;
    // Assuming wrapper + ref div
    expect(messages.length).toBe(2); 
  });

  it('handles clicking a suggested question', () => {
    render(<ChatAssistant />);
    const suggestedBtn = screen.getByText('How do I register?');
    fireEvent.click(suggestedBtn);
    expect(screen.getByText('How do I register?')).toBeInTheDocument();
  });
});
