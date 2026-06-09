import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Send, Upload, Bot, User as UserIcon, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://fingenius-1.onrender.com/api';

const AIChat = () => {
  const { user } = useAuth();

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hello! I am FinGenius AI. How can I help you with your finances today? You can ask me to analyze your spending or upload a receipt to automatically add an expense.'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = input;

    setInput('');
    setMessages((prev) => [
      ...prev,
      {
        role: 'user',
        content: userMessage
      }
    ]);

    setLoading(true);

    try {
      const { data } = await axios.post(
        `${API_URL}/ai/chat`,
        { message: userMessage },
        {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply
        }
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setMessages((prev) => [
      ...prev,
      {
        role: 'user',
        content: `[Uploaded Receipt: ${file.name}]`
      }
    ]);

    setLoading(true);

    const formData = new FormData();
    formData.append('receipt', file);

    try {
      const { data } = await axios.post(
        `${API_URL}/ai/scan`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      await axios.post(
        `${API_URL}/transactions/expenses`,
        data,
        {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `I have successfully scanned the receipt and added an expense of **${data.amount}** for **${data.title}** under **${data.category}**.`
        }
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Failed to process the receipt. Please make sure the image is clear.'
        }
      ]);
    } finally {
      setLoading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const suggestedPrompts = [
    'Analyze my spending pattern',
    'Where am I overspending?',
    'Create a budget plan',
    'What was my biggest expense?'
  ];

  return (
    <div className="max-w-4xl mx-auto h-[80vh] flex flex-col glass-card overflow-hidden">
      <div className="bg-primary-600 p-4 text-white flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Bot className="w-6 h-6" />
          <h2 className="text-xl font-bold">FinGenius AI Assistant</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white/50 dark:bg-dark-800/50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === 'user'
                ? 'justify-end'
                : 'justify-start'
            }`}
          >
            <div
              className={`flex max-w-[80%] space-x-3 ${
                msg.role === 'user'
                  ? 'flex-row-reverse space-x-reverse'
                  : 'flex-row'
              }`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  msg.role === 'user'
                    ? 'bg-primary-100 text-primary-600'
                    : 'bg-blue-100 text-blue-600'
                }`}
              >
                {msg.role === 'user' ? (
                  <UserIcon size={16} />
                ) : (
                  <Bot size={16} />
                )}
              </div>

              <div
                className={`p-4 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-primary-600 text-white rounded-tr-none'
                    : 'bg-gray-100 dark:bg-gray-700 dark:text-white rounded-tl-none'
                }`}
              >
                <div className="prose dark:prose-invert max-w-none text-sm">
                  {msg.role === 'assistant' ? (
                    <ReactMarkdown>
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="flex space-x-3 max-w-[80%]">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                <Bot size={16} />
              </div>

              <div className="p-4 rounded-2xl bg-gray-100 dark:bg-gray-700 flex items-center space-x-2 rounded-tl-none">
                <Loader2 className="w-4 h-4 animate-spin text-gray-500" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  FinGenius is typing...
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {messages.length < 3 && (
        <div className="px-6 py-2 flex flex-wrap gap-2 justify-center bg-gray-50 dark:bg-dark-800">
          {suggestedPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => setInput(prompt)}
              className="text-xs px-3 py-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full hover:bg-primary-50 dark:hover:bg-primary-900/30 text-gray-700 dark:text-gray-300 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      <div className="p-4 bg-white dark:bg-dark-800 border-t border-gray-200 dark:border-gray-700">
        <form
          onSubmit={handleSendMessage}
          className="flex items-center space-x-2"
        >
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileUpload}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-3 text-gray-500 hover:text-primary-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <Upload className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask FinGenius or upload a receipt..."
            className="flex-1 input-field border-none bg-gray-100 dark:bg-dark-700 rounded-full px-6"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIChat;