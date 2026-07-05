import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AIChatPopupProps {
  show: boolean;
  onClose: () => void;
}

interface Message {
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

const botReplies: { [key: string]: string } = {
  "career": "We offer personalized career counselling based on your strengths and interests.",
  "engineering": "Engineering offers diverse fields like Computer Science, Mechanical, Electrical, and Civil. Which one interests you?",
  "fees": "Our counselling fees start at ₹499, with discounts for students.",
  "contact": "You can reach us at contact@careercounsel.com or call +91-9876543210.",
  "default": "I&apos;m here to help you with career guidance. Can you try asking in another way?"
};

const AIChatPopup: React.FC<AIChatPopupProps> = ({ show, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (show) {
      const storedMessages = localStorage.getItem('aiChatMessages');
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      } else {
        setMessages([
          { text: 'Hello, I am MyCareerBuddy. How can I help you?', sender: 'ai', timestamp: new Date().toLocaleTimeString() },
        ]);
      }
    }
  }, [show]);

  useEffect(() => {
    if (show && messages.length > 0) {
      localStorage.setItem('aiChatMessages', JSON.stringify(messages));
    }
    scrollToBottom();
  }, [messages, show]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage: Message = { text: input, sender: 'user', timestamp: new Date().toLocaleTimeString() };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInput('');
    setIsTyping(true);

    const lowerCaseInput = input.toLowerCase();
    let aiReplyText = botReplies.default;

    for (const key in botReplies) {
      if (key !== 'default' && lowerCaseInput.includes(key)) {
        aiReplyText = botReplies[key];
        break;
      }
    }

    setTimeout(() => {
      setIsTyping(false);
      const aiMessage: Message = { text: aiReplyText, sender: 'ai', timestamp: new Date().toLocaleTimeString() };
      setMessages((prevMessages) => [...prevMessages, aiMessage]);
    }, 1000); // Simulate typing delay

    setInput('');
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-[80px] right-[20px] w-[90vw] max-w-sm h-[80vh] sm:w-96 sm:h-[500px] bg-white rounded-lg shadow-lg flex flex-col z-50"
        >
          <div className="flex justify-between items-center p-4 bg-blue-600 text-white rounded-t-lg">
            <h2 className="text-lg font-bold">CareerBot</h2>
            <button onClick={onClose} className="text-white hover:text-gray-200 text-2xl leading-none">
              &times;
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-2 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}
              >
                <span
                  className={`inline-block p-2 rounded-lg ${msg.sender === 'user' ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-800'}`}
                >
                  {msg.text}
                  <span className="block text-xs text-gray-500 mt-1">{msg.timestamp}</span>
                </span>
              </div>
            ))}
            {isTyping && (
              <div className="mb-2 text-left">
                <span className="inline-block p-2 rounded-lg bg-gray-200 text-gray-800">
                  Typing...
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="mt-2 w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
              Send
            </button>
            <button
              type="button"
              onClick={() => setMessages([])}
              className="mt-2 w-full bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
            >
              Clear Chat
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AIChatPopup;
