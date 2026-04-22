import React, { useState, useRef, useEffect, useCallback } from 'react';
import './ChatAssistant.css';
import { analytics } from '../services/firebase';
import { logEvent } from 'firebase/analytics';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
}

interface Intent {
  keywords: string[];
  response: string;
}

const intents: Intent[] = [
  {
    keywords: ['register', 'registration', 'sign up', 'apply'],
    response: 'You can register to vote online, by mail, or in person. The deadline is usually 30 days before the election.'
  },
  {
    keywords: ['where', 'location', 'polling place', 'find'],
    response: 'You can find your polling location by checking your local election office website or your voter registration card.'
  },
  {
    keywords: ['when', 'date', 'day', 'early voting', 'time'],
    response: 'Election Day is the primary day to vote, but early voting usually starts 15 days prior. Check the timeline for details.'
  },
  {
    keywords: ['id', 'identification', 'bring', 'documents', 'license'],
    response: 'Identification requirements vary by location. Some places require a photo ID, while others accept a utility bill or bank statement.'
  }
];

const defaultResponse = 'I can help with questions about registration, polling locations, voting dates, and ID requirements. What would you like to know?';

const suggestedQuestions = [
  "How do I register?",
  "Where do I vote?",
  "When is election day?",
  "Do I need an ID?"
];

const ChatAssistant: React.FC = React.memo(() => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hello! I am your Election Assistant. Ask me anything about the voting process.', sender: 'assistant' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Auto-focus input for better accessibility/usability
    inputRef.current?.focus();
  }, []);

  const processMessage = useCallback((userText: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: userText,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    if (analytics) {
      try { logEvent(analytics, 'chat_message_sent', { text_length: userText.length }); } catch (e) { analytics.logEvent('chat_message_sent'); }
    }

    // Simulate basic NLP matching
    setTimeout(() => {
      const lowerInput = userText.toLowerCase();
      let responseText = defaultResponse;

      for (const intent of intents) {
        if (intent.keywords.some(kw => lowerInput.includes(kw))) {
          responseText = intent.response;
          break;
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'assistant'
      };
      
      setIsTyping(false);
      setMessages(prev => [...prev, assistantMessage]);
    }, 800); // slightly longer delay for typing feel
  }, []);

  const handleSend = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    processMessage(input);
  }, [input, processMessage]);

  const handleSuggestedQuestion = useCallback((question: string) => {
    processMessage(question);
  }, [processMessage]);

  return (
    <div className="chat-container card animate-fade-in" aria-label="Chat with Election Assistant" role="region">
      <div className="chat-header">
        <h3>Election Assistant</h3>
        <span className="status-indicator" aria-label="Status: Online"></span>
      </div>
      
      <div className="chat-messages" role="log" aria-live="polite" aria-atomic="false" aria-relevant="additions">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className={`message ${msg.sender}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper assistant" aria-hidden="true">
            <div className="message assistant typing">
              <span>.</span><span>.</span><span>.</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="suggested-questions" aria-label="Suggested questions" role="group" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', padding: '0.5rem 1rem' }}>
         {suggestedQuestions.map((q, index) => (
             <button 
                key={index} 
                className="chip-btn" 
                style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-primary)', cursor: 'pointer' }}
                onClick={() => handleSuggestedQuestion(q)}
                aria-label={`Ask: ${q}`}
             >
                 {q}
             </button>
         ))}
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          aria-label="Message input"
          className="chat-input"
        />
        <button type="submit" className="btn btn-primary send-btn" aria-label="Send message" disabled={!input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
});

export default ChatAssistant;
