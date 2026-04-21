import React, { useState, useRef, useEffect } from 'react';
import './ChatAssistant.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
}

const mockResponses: Record<string, string> = {
  'register': 'You can register to vote online, by mail, or in person. The deadline is usually 30 days before the election.',
  'where': 'You can find your polling location by checking your local election office website or your voter registration card.',
  'when': 'Election Day is the primary day to vote, but early voting usually starts 15 days prior. Check the timeline for details.',
  'id': 'Identification requirements vary by location. Some places require a photo ID, while others accept a utility bill or bank statement.',
  'default': 'I can help with questions about registration, polling locations, voting dates, and ID requirements. What would you like to know?'
};

const ChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hello! I am your Election Assistant. Ask me anything about the voting process.', sender: 'assistant' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate basic NLP matching
    setTimeout(() => {
      const lowerInput = userMessage.text.toLowerCase();
      let responseText = mockResponses['default'];

      for (const key of Object.keys(mockResponses)) {
        if (lowerInput.includes(key) && key !== 'default') {
          responseText = mockResponses[key];
          break;
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'assistant'
      };
      setMessages(prev => [...prev, assistantMessage]);
    }, 600);
  };

  return (
    <div className="chat-container card animate-fade-in" aria-label="Chat with Election Assistant">
      <div className="chat-header">
        <h3>Election Assistant</h3>
        <span className="status-indicator"></span>
      </div>
      
      <div className="chat-messages" role="log" aria-live="polite">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className={`message ${msg.sender}`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          aria-label="Message input"
          className="chat-input"
        />
        <button type="submit" className="btn btn-primary send-btn" aria-label="Send message">
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatAssistant;
