import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Timeline from '../components/Timeline';
import ChatAssistant from '../components/ChatAssistant';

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
});
