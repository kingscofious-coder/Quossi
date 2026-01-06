"use client";

import React, { useState } from 'react';
import { Bot, Send } from 'lucide-react';

export default function AutomateTradingChat() {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      console.log('Sending message:', message);
      // Add your send logic here
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="text-yellow-500">automate</span> your trading
          </h1>
          <p className="text-gray-400 text-lg">
            Describe your strategy. I'll help turn it into an automation bot.
          </p>
        </div>

        {/* Chat Message */}
        <div className="mb-8">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bot className="w-5 h-5 text-yellow-500" />
              <span className="text-yellow-500 text-sm font-semibold">
                Automation Assistant
              </span>
            </div>
            <p className="text-gray-200 leading-relaxed">
              Hey! I'm here to help you automate your trading strategy. Tell me about your current trading approach — what signals do you use? What are your entry and exit rules? Don't worry about being technical, just explain it like you would to a friend.
            </p>
          </div>
        </div>

        {/* Input Area */}
        <div className="relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Describe your trading strategy..."
            className="w-full bg-zinc-900 text-white placeholder-gray-500 p-6 pr-24 rounded-2xl border border-zinc-800 focus:border-zinc-700 focus:outline-none focus:ring-0 transition-colors resize-none min-h-[120px]"
            rows={4}
          />
          <button
            onClick={handleSend}
            className="absolute bottom-6 right-6 bg-yellow-600 hover:bg-yellow-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </div>
      </div>
    </div>
  );
}